import { expect, test } from '@playwright/test';

const TRECHOS = ['emaranhado', 'nos', 'primeiro-fio', 'tres-provas', 'em-comum', 'como-nasce', 'depois-da-entrega', 'seu-fio'];

test('os oito trechos estão na página, com o título e as três telas reais no topo', async ({ page }) => {
  await page.goto('/?sem-abertura');
  await expect(page.locator('main section')).toHaveCount(8);
  for (const id of TRECHOS) await expect(page.locator(`#${id}`)).toBeAttached();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('O complexo, naturalmente simples.');
  const telas = page.locator('#emaranhado .colagem img');
  await expect(telas).toHaveCount(3);
  for (const img of await telas.all()) await expect.poll(() => img.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator('#emaranhado .colagem .aviso-demo')).toHaveCount(3);
});
test('sem JavaScript: os oito trechos, as três telas, a listagem e o ciclo estão no HTML', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator('main section')).toHaveCount(8);
  await expect(page.locator('#emaranhado .colagem img')).toHaveCount(3);
  await expect(page.locator('.lista-produtos li')).toHaveCount(3);
  await expect(page.locator('#como-nasce .ciclo svg:visible')).toHaveCount(1); // o ciclo já vem desenhado do servidor
  await expect(page.locator('#como-nasce .ciclo-no:visible')).toHaveCount(6);
  for (const el of await page.locator('[data-reveal]').all()) await expect(el).not.toHaveCSS('opacity', '0');
  await ctx.close();
});
test('a tela do topo é a imagem prioritária e vem em WebP com tamanhos', async ({ page }) => {
  await page.goto('/?sem-abertura');
  const img = page.locator('#emaranhado .colagem img').first();
  await expect(img).toHaveAttribute('loading', 'eager');
  await expect(img).toHaveAttribute('srcset', /\.webp \d+w/);
  await expect(img).toHaveAttribute('width', /\d+/);
  await expect(img).toHaveAttribute('height', /\d+/);
});
test('a listagem diz para quem é cada produto e cita funções, sem citar quem usa', async ({ page }) => {
  await page.goto('/?sem-abertura');
  const lista = page.locator('.lista-produtos');
  await expect(lista.locator('li')).toHaveCount(3);
  await expect(lista).toContainText('Para times de venda.');
  await expect(lista).toContainText('Funil por etapas');
  await expect(lista.getByRole('link').first()).toHaveAttribute('href', '/agroflow');
  await expect(page.locator('main')).not.toContainText(/em operação|empresas reais|\bmotor\b/i);
  await expect(page.locator('.sinal, header svg')).toHaveCount(0);
});
test('os três produtos ficam em fundo escuro e levam ao modo demonstração', async ({ page }) => {
  await page.goto('/?sem-abertura');
  await expect(page.locator('#tres-provas')).toHaveCSS('background-color', 'rgb(11, 17, 32)');
  await expect(page.locator('#tres-provas article')).toHaveCount(3);
  await expect(page.locator('#tres-provas article img')).toHaveCount(3);
  await expect(page.locator('#tres-provas .aviso-demo')).toHaveCount(3);
  await expect(page.locator('#tres-provas').getByRole('link', { name: 'Ver o CRM OS em modo demonstração' })).toHaveAttribute('href', '/crm-os#demonstracao');
});
test('o fio da tese se resolve inteiro quando o trecho aparece', async ({ page }) => {
  await page.goto('/?sem-abertura');
  const fio = page.locator('#primeiro-fio [data-progresso]');
  await expect(fio).toHaveAttribute('data-progresso', '0');
  await page.locator('#primeiro-fio').scrollIntoViewIfNeeded();
  await expect(fio).toHaveAttribute('data-progresso', '1', { timeout: 8000 });
});
test('movimento reduzido: fio já resolvido, nada escondido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('#primeiro-fio [data-progresso]')).toHaveAttribute('data-progresso', '1');
  for (const el of await page.locator('[data-reveal]').all()) await expect(el).not.toHaveCSS('opacity', '0');
  await expect(page.locator('#como-nasce .ciclo-ponto')).toHaveCount(0);
});
test('?progresso congela o fio da tese e a âncora leva ao trecho', async ({ page }) => {
  await page.goto('/?progresso=0.5#primeiro-fio');
  await expect(page.locator('#primeiro-fio [data-progresso]')).toHaveAttribute('data-progresso', '0.5');
  await expect(page.locator('#primeiro-fio')).toBeInViewport();
});
test('o método é um ciclo e o fecho leva ao mapa e ao WhatsApp', async ({ page }) => {
  await page.goto('/?sem-abertura');
  await expect(page.locator('#como-nasce .ciclo-no:visible')).toHaveCount(6);
  await expect(page.locator('#depois-da-entrega .degrau')).toHaveCount(3);
  await expect(page.locator('#seu-fio').getByRole('link', { name: 'Montar o mapa da minha operação' })).toHaveAttribute('href', '/mapa');
  await expect(page.locator('#seu-fio').getByRole('link', { name: 'Falar pelo WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+/);
});
