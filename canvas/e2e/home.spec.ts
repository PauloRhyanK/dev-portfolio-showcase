import { expect, test } from '@playwright/test';

const TRECHOS = ['emaranhado', 'nos', 'primeiro-fio', 'tres-provas', 'em-comum', 'como-nasce', 'depois-da-entrega', 'seu-fio'];

test('os oito trechos estão no DOM antes de qualquer scroll', async ({ page }) => {
  await page.goto('/p/home');
  await expect(page.locator('main section')).toHaveCount(8);
  for (const id of TRECHOS) await expect(page.locator(`#${id}`)).not.toHaveCSS('opacity', '0');
});
test('título e atalhos dos produtos na primeira tela', async ({ page }) => {
  await page.goto('/p/home');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('O complexo, naturalmente simples.');
  await expect(page.getByRole('link', { name: 'Ver os produtos' })).toBeInViewport();
  await expect(page.locator('#emaranhado .colagem img').first()).toBeInViewport();
});
test('o fio se resolve inteiro quando o trecho aparece, mesmo sem continuar rolando', async ({ page }) => {
  await page.goto('/p/home?sem-abertura');
  await expect(page.locator('[data-progresso]')).toHaveAttribute('data-progresso', '0');
  await page.locator('#primeiro-fio').scrollIntoViewIfNeeded();
  await expect(page.locator('[data-progresso]')).toHaveAttribute('data-progresso', '1', { timeout: 6000 });
});
test('movimento reduzido: fio organizado e mesmo conteúdo', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/p/home');
  await expect(page.locator('[data-progresso]')).toHaveAttribute('data-progresso', '1');
  await expect(page.locator('main section')).toHaveCount(8);
});
test('?progresso congela o fio', async ({ page }) => {
  await page.goto('/p/home?progresso=0.46');
  await expect(page.locator('[data-progresso]')).toHaveAttribute('data-progresso', '0.46');
});

test('o topo mostra uma tela real de cada produto, sem logotipos', async ({ page }) => {
  await page.goto('/p/home?sem-abertura');
  const telas = page.locator('#emaranhado .colagem img');
  await expect(telas).toHaveCount(3);
  for (const img of await telas.all()) await expect.poll(() => img.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator('.sinal')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'KusterTech' })).toHaveText('KusterTech');
});
test('a listagem diz para quem é cada produto e cita funções, sem "em operação"', async ({ page }) => {
  await page.goto('/p/home?sem-abertura');
  const lista = page.locator('.lista-produtos');
  await expect(lista.locator('li')).toHaveCount(3);
  await expect(lista).toContainText('Para times de venda.');
  await expect(lista).toContainText('Funil por etapas');
  await expect(page.locator('main')).not.toContainText(/em operação|empresas reais/i);
  await expect(page.locator('main')).not.toContainText(/\bnó 0\d|nós 0\d/i);
});
test('os três produtos ficam em fundo escuro, cada um com uma tela real e o caminho para a demonstração', async ({ page }) => {
  await page.goto('/p/home?sem-abertura');
  await expect(page.locator('#tres-provas')).toHaveCSS('background-color', 'rgb(11, 17, 32)');
  await expect(page.locator('#tres-provas article')).toHaveCount(3);
  await expect(page.locator('#tres-provas article img')).toHaveCount(3);
  await page.locator('#tres-provas').getByRole('link', { name: 'Ver o CRM OS em modo demonstração' }).click();
  await expect(page).toHaveURL(/\/p\/crm-os#demonstracao/);
  await expect(page.locator('#demonstracao')).toBeInViewport();
});
test('a abertura sai sozinha e libera a página', async ({ page }) => {
  await page.goto('/p/home');
  await expect(page.locator('.abertura-cortina')).toHaveCount(0, { timeout: 5000 });
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
});
test('movimento reduzido: sem abertura e nada escondido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/p/home');
  await expect(page.locator('.abertura-cortina')).toHaveCount(0);
  for (const el of await page.locator('[data-reveal]').all()) await expect(el).not.toHaveCSS('opacity', '0');
});
test('a âncora leva ao trecho pedido', async ({ page }) => {
  await page.goto('/p/home?progresso=0.5#primeiro-fio');
  await expect(page.locator('#primeiro-fio')).toBeInViewport();
});
