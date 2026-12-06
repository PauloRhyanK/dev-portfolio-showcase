import { expect, test } from '@playwright/test';

// Casos levantados na revisão da fase 1.

test('a imagem de compartilhamento não é um recorte de tela sem aviso', async ({ page, request }) => {
  for (const rota of ['/', '/crm-os']) {
    await page.goto(rota);
    const imagem = (await page.locator('meta[property="og:image"]').getAttribute('content'))!;
    expect(new URL(imagem).pathname).toMatch(/^\/compartilhar\/[a-z-]+\.jpg$/); // cartão montado com o aviso dentro, não a captura crua
    const resposta = await request.get(new URL(imagem).pathname);
    expect(resposta.status()).toBe(200);
    expect(resposta.headers()['content-type']).toBe('image/jpeg');
  }
});
test('os desenhos animam a entrada mesmo quando o JavaScript chega devagar', async ({ page }) => {
  await page.route(/\.js$/, rota => new Promise(r => setTimeout(r, 300)).then(() => rota.continue()));
  // No método o ciclo já nasce na primeira tela: não é escondido para entrar, e o ponto começa a andar.
  await page.goto('/metodo', { waitUntil: 'networkidle' });
  await expect(page.locator('#etapas .ciclo')).toHaveAttribute('data-fase', 'parado');
  await expect(page.locator('#etapas .ciclo-ponto:visible')).toHaveCount(1);
  // Na home ele fica lá embaixo: espera escondido e entra quando aparece.
  await page.goto('/', { waitUntil: 'networkidle' });
  const daHome = page.locator('#como-nasce .ciclo');
  await expect(daHome).toHaveAttribute('data-fase', 'esperando'); // já hidratado e aguardando, antes de aparecer
  await daHome.scrollIntoViewIfNeeded();
  await expect(daHome).toHaveAttribute('data-fase', 'visto');
});
test('quem começa a visita em outra página não vê a abertura ao ir para a home', async ({ page }) => {
  await page.goto('/agroflow', { waitUntil: 'load' });
  await page.getByRole('link', { name: 'KusterTech' }).first().click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('O complexo, naturalmente simples.');
  await expect(page.locator('.abertura-cortina')).toHaveCount(0);
});
test('enquanto o registro no servidor não existe, o envio do mapa diz que depende do WhatsApp', async ({ page }) => {
  await page.goto('/mapa?estado=resultado-produto');
  await expect(page.locator('.mapa-ilha')).toHaveAttribute('data-pronto', 'true');
  await page.getByLabel('WhatsApp ou e-mail').fill('ana@exemplo.com');
  await page.getByRole('button', { name: 'Enviar meu mapa' }).click();
  await expect(page.getByRole('alert')).toContainText('O envio agora depende da mensagem');
  await expect(page.getByRole('link', { name: 'Abrir no WhatsApp' })).toBeVisible();
});
test('parâmetros estranhos na URL não derrubam o mapa', async ({ page }) => {
  for (const consulta of ['tipo=toString', 'tipo=constructor', 'estado=constructor', 'estado=__proto__']) {
    await page.goto(`/mapa?${consulta}`);
    await expect(page.locator('.mapa-ilha')).toHaveAttribute('data-pronto', 'true');
    await expect(page.getByRole('radio')).toHaveCount(4);
  }
});
test('com a demonstração em tela cheia, a página de trás não rola', async ({ page, isMobile }) => {
  test.skip(isMobile, 'a roda do mouse é do computador');
  await page.goto('/crm-os#demonstracao');
  const demo = page.locator('.modo-demo');
  await demo.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => !document.querySelector('#demonstracao astro-island[ssr]'));
  await page.waitForTimeout(1500); // o scroll suave termina de assentar
  await demo.getByRole('button', { name: 'Abrir demonstração' }).click();
  await expect(page.locator('dialog.demo-cheia')).toBeVisible();
  const antes = await page.evaluate(() => scrollY);
  await page.mouse.move(700, 450); await page.mouse.wheel(0, 600);
  await page.waitForTimeout(900);
  expect(await page.evaluate(() => scrollY)).toBe(antes);
});
test('a página 404 não se declara como a home', async ({ page }) => {
  await page.goto('/nao-existe');
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:url"]')).toHaveCount(0);
});
test('trocar de página várias vezes não soma scroll suave: a roda anda o mesmo que numa página recém-aberta', async ({ page, isMobile }) => {
  test.skip(isMobile, 'no celular não há scroll suave');
  const andar = async () => { await page.waitForTimeout(1200); await page.mouse.move(700, 450); await page.mouse.wheel(0, 300); await page.waitForTimeout(1600); return page.evaluate(() => Math.round(scrollY)); };
  await page.goto('/metodo', { waitUntil: 'networkidle' });
  const referencia = await andar();
  expect(referencia).toBeGreaterThan(100);
  await page.goto('/?sem-abertura', { waitUntil: 'networkidle' });
  for (const [link, url] of [['Método', /\/metodo$/], ['KusterTech', /localhost:\d+\/$/], ['Método', /\/metodo$/]] as const) { await page.getByRole('link', { name: link }).first().click(); await expect(page).toHaveURL(url); }
  expect(Math.abs(await andar() - referencia)).toBeLessThanOrEqual(4);
});
test('nenhuma palavra proibida no título, na descrição, nos textos alternativos, nos atributos nem na 404', async ({ page }) => {
  const proibido = /extraordin|soluções|inovador|\bmotor\b|\bCAIS\b|L&T|Paraíso|em operação|empresas reais/i;
  for (const rota of ['/', '/agroflow', '/crm-os', '/church-manager', '/metodo', '/mapa', '/privacidade', '/nao-existe']) {
    await page.goto(rota);
    const html = await page.evaluate(() => { const c = document.documentElement.cloneNode(true) as HTMLElement; c.querySelectorAll('script, style').forEach(e => e.remove()); return c.outerHTML; });
    expect(html.match(proibido)?.[0] ?? null, rota).toBeNull();
  }
});
test('o aviso de dados demonstrativos está à vista ao lado de cada tela, não só no HTML', async ({ page }) => {
  for (const rota of ['/?sem-abertura', '/church-manager']) {
    await page.goto(rota);
    const figuras = page.locator('figure.print');
    for (const figura of await figuras.all()) { await figura.scrollIntoViewIfNeeded(); await expect(figura.locator('.aviso-demo')).toBeVisible(); }
  }
});
