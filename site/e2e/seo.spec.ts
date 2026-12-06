import { expect, test } from '@playwright/test';

const ROTAS = ['/', '/agroflow', '/crm-os', '/church-manager', '/metodo', '/mapa', '/privacidade'];

test('toda página tem título, descrição, canônico e imagem de compartilhamento que existe', async ({ page, request }) => {
  const titulos = new Set<string>();
  for (const rota of ROTAS) {
    await page.goto(rota);
    await expect(page).toHaveTitle(/^.{10,60}$/);
    titulos.add(await page.title());
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /^.{70,160}$/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://www.kustertech.com${rota}`);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `https://www.kustertech.com${rota}`);
    const imagem = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(imagem).toMatch(/^https:\/\/www\.kustertech\.com\/.+\.jpe?g$/);
    const resposta = await request.get(new URL(imagem!).pathname);
    expect(resposta.status()).toBe(200);
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200');
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  }
  expect(titulos.size).toBe(ROTAS.length);
});
test('o mapa do site lista as sete páginas e o robots aponta para ele', async ({ request }) => {
  const mapa = await (await request.get('/sitemap-0.xml')).text();
  for (const rota of ROTAS) expect(mapa).toContain(`<loc>https://www.kustertech.com${rota}</loc>`);
  expect(mapa.match(/<loc>/g)).toHaveLength(ROTAS.length); // nada além das sete páginas
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://www.kustertech.com/sitemap-index.xml');
});
test('cada página tem um só h1 e os títulos não pulam nível', async ({ page }) => {
  for (const rota of ROTAS) {
    await page.goto(rota);
    await expect(page.locator('h1')).toHaveCount(1);
    const niveis = await page.locator('main h1, main h2, main h3, main h4').evaluateAll(els => els.map(e => Number(e.tagName[1])));
    for (let i = 1; i < niveis.length; i++) expect(niveis[i] - niveis[i - 1], `${rota}: h${niveis[i - 1]} seguido de h${niveis[i]}`).toBeLessThanOrEqual(1);
  }
});
test('os dados estruturados descrevem a casa e cada produto, sem preço nem nota', async ({ page }) => {
  await page.goto('/');
  expect(JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)).toMatchObject({ '@type': 'Organization', name: 'KusterTech' });
  await page.goto('/church-manager');
  const dados = (await page.locator('script[type="application/ld+json"]').textContent())!;
  expect(JSON.parse(dados)).toMatchObject({ '@type': 'SoftwareApplication', name: 'Church Manager' });
  expect(dados).not.toMatch(/price|rating|review|offers/i);
});
test('a página 404 não entra na busca', async ({ page }) => {
  await page.goto('/nao-existe');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
});
