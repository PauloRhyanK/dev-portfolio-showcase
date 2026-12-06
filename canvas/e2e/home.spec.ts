import { expect, test } from '@playwright/test';

const TRECHOS = ['emaranhado', 'nos', 'primeiro-fio', 'tres-provas', 'em-operacao', 'como-nasce', 'depois-da-entrega', 'seu-fio'];

test('os oito trechos estão no DOM antes de qualquer scroll', async ({ page }) => {
  await page.goto('/p/home');
  await expect(page.locator('main section')).toHaveCount(8);
  for (const id of TRECHOS) await expect(page.locator(`#${id}`)).not.toHaveCSS('opacity', '0');
});
test('título e atalhos dos produtos na primeira tela', async ({ page }) => {
  await page.goto('/p/home');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('O complexo, naturalmente simples.');
  for (const nome of ['AgroFlow', 'CRM OS', 'Church Manager']) await expect(page.getByRole('link', { name: nome }).first()).toBeInViewport();
});
test('o scroll avança o fio', async ({ page }) => {
  await page.goto('/p/home');
  const antes = await page.locator('[data-progresso]').getAttribute('data-progresso');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect.poll(() => page.locator('[data-progresso]').getAttribute('data-progresso')).not.toBe(antes);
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

test('o topo traz três peças que conversam: papel, conversa e tela', async ({ page }) => {
  await page.goto('/p/home?sem-abertura');
  for (const legenda of ['folha de separação', 'conversa', 'pedido conferido']) await expect(page.locator('#emaranhado .colagem').getByText(legenda).first()).toBeAttached();
  await expect(page.locator('#emaranhado .sinal').first()).toBeAttached();
});
test('as três provas ficam em fundo escuro, cada uma com o seu par de peças ou a demonstração', async ({ page }) => {
  await page.goto('/p/home?sem-abertura');
  await expect(page.locator('#tres-provas')).toHaveCSS('background-color', 'rgb(11, 29, 26)');
  await expect(page.locator('#tres-provas article')).toHaveCount(3);
  await expect(page.locator('#tres-provas').getByText('planilha de contatos')).toBeAttached();
  await expect(page.locator('#tres-provas').getByText('roteiro do culto')).toBeAttached();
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
