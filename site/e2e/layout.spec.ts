import { expect, test } from '@playwright/test';

test('sem JavaScript: título visível, topo e rodapé com links, nada coberto', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('.abertura-cortina')).toHaveCount(0);
  // no celular o menu do topo fica recolhido; os links existem no HTML e também no rodapé
  for (const nome of ['AgroFlow', 'CRM OS', 'Church Manager', 'Método']) {
    await expect(page.locator('nav[aria-label="Principal"] a', { hasText: nome })).toHaveAttribute('href', /^\/[a-z-]+$/);
    await expect(page.locator('footer').getByRole('link', { name: nome })).toBeVisible();
  }
  await expect(page.getByRole('link', { name: 'KusterTech' })).toHaveAttribute('href', '/');
  await expect(page.locator('footer').getByRole('link', { name: 'Privacidade' })).toHaveAttribute('href', '/privacidade');
  for (const el of await page.locator('[data-reveal]').all()) await expect(el).not.toHaveCSS('opacity', '0');
  await ctx.close();
});
test('o topo e o rodapé não têm logotipo, só o nome com Tech em azul', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('header svg, header img')).toHaveCount(0);
  await expect(page.locator('.dir-marca b')).toHaveCSS('color', 'rgb(45, 107, 228)');
});
test('trocar de página três vezes não duplica o scroll suave nem deixa bloco invisível', async ({ page, isMobile }) => {
  await page.goto('/?sem-abertura');
  const destinos = isMobile ? ['Mapa da operação', 'KusterTech', 'Mapa da operação'] : ['Método', 'KusterTech', 'Método'];
  for (const destino of destinos) { await page.getByRole('link', { name: destino }).first().click(); await page.waitForLoadState('networkidle'); }
  expect(await page.evaluate(() => document.querySelectorAll('html.lenis').length)).toBeLessThanOrEqual(1);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect.poll(async () => page.locator('[data-reveal]').evaluateAll(els => els.filter(e => getComputedStyle(e).opacity === '0').length)).toBe(0);
});
test('movimento reduzido: sem abertura e sem scroll suave', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.abertura-cortina')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.classList.contains('lenis'))).toBe(false);
});
test('a abertura aparece só na primeira visita da sessão e sai sozinha', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.abertura-cortina')).toHaveCount(1);
  await expect(page.locator('.abertura-cortina')).toHaveCount(0, { timeout: 6000 });
  await page.reload();
  await expect(page.locator('.abertura-cortina')).toHaveCount(0);
});
