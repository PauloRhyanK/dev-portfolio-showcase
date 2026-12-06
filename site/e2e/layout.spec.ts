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
  const outra = isMobile ? { link: 'Mapa da operação', url: /\/mapa$/ } : { link: 'Método', url: /\/metodo$/ };
  for (const destino of [outra, { link: 'KusterTech', url: /localhost:\d+\/$/ }, outra]) {
    await page.getByRole('link', { name: destino.link }).first().click();
    await expect(page).toHaveURL(destino.url); // a troca é feita sem recarregar: sem esperar por ela, o teste rolaria a página antiga
    await page.waitForLoadState('networkidle');
  }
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

test('a primeira tela nunca é escondida pelo movimento; o resto entra quando aparece', async ({ page }) => {
  await page.goto('/agroflow', { waitUntil: 'load' });
  const daPrimeiraTela = page.locator('#promessa [data-reveal]');
  const deBaixo = page.locator('#conversa [data-reveal]');
  await expect(deBaixo).toHaveCSS('opacity', '0'); // o movimento ligou: o que está abaixo espera para entrar
  for (const el of await daPrimeiraTela.all()) await expect(el).toHaveCSS('opacity', '1');
  await expect(page.locator('#promessa [data-recorte]')).toHaveCSS('clip-path', 'none'); // a tela do topo não é recortada
  await page.evaluate(async () => { for (let y = 0; y <= document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } });
  for (const el of await page.locator('[data-reveal]').all()) await expect(el).toHaveCSS('opacity', '1'); // nada fica para trás
});
test('a abertura já está na página antes de o script de movimento chegar', async ({ page }) => {
  await page.route(/pagina\..*\.js/, rota => new Promise(r => setTimeout(r, 600)).then(() => rota.continue()));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.abertura-cortina')).toHaveCount(1);
  await expect(page.locator('.abertura-cortina')).toHaveCount(0, { timeout: 6000 });
});
