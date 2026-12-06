import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ROTAS = ['/', '/agroflow', '/crm-os', '/church-manager', '/metodo', '/mapa', '/privacidade'];
const ESTADOS = ['/mapa?estado=resultado-produto', '/mapa?estado=resultado-porta', '/mapa?estado=envio-falhou'];

for (const rota of [...ROTAS, ...ESTADOS]) {
  test(`${rota} não rola na horizontal`, async ({ page }) => {
    await page.goto(rota);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    if (rota.includes('estado=')) await expect(page.locator('.resultado')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
  test(`${rota} passa na verificação de acessibilidade AA`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' }); // mede o estado final, não o meio de uma entrada
    await page.goto(rota, { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    if (rota.includes('estado=')) await expect(page.locator('.resultado')).toBeVisible();
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(r.violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(' | ')}`)).toEqual([]);
  });
  test(`${rota}: o h1 está no HTML e termina no lugar, sem nada por cima`, async ({ page }) => {
    await page.goto(rota, { waitUntil: 'domcontentloaded' });
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toBeVisible({ timeout: 1000 });
    await expect(page.locator('.abertura-cortina')).toHaveCount(0, { timeout: 4000 }); // na home, a abertura sai sozinha
    // as palavras do título sobem de dentro de uma máscara: no fim, nenhuma fica deslocada
    await expect.poll(() => h1.locator('.pal-i').evaluateAll(ps => ps.filter(p => Math.abs(new DOMMatrix(getComputedStyle(p).transform).m42) > 0.5).length), { timeout: 4000 }).toBe(0);
    const caixa = (await h1.boundingBox())!;
    const noTopo = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('h1') !== null, [caixa.x + 8, caixa.y + caixa.height / 2]);
    expect(noTopo).toBe(true);
  });
}
for (const largura of [360, 1920]) for (const rota of ROTAS) test(`${rota} a ${largura}px: nada cortado nem rolando de lado`, async ({ browser }, info) => {
  test.skip(info.project.name !== 'computador', 'a largura é fixada pelo próprio teste');
  const ctx = await browser.newContext({ viewport: { width: largura, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(rota);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  const h1 = (await page.getByRole('heading', { level: 1 }).boundingBox())!;
  expect(h1.x).toBeGreaterThanOrEqual(0); expect(h1.x + h1.width).toBeLessThanOrEqual(largura);
  // nenhum bloco de conteúdo espremido: foi assim que o mapa quebrou uma vez sem rolar de lado
  const espremidos = await page.locator('main h2, main p, main li, main fieldset').evaluateAll(els => els.filter(e => !e.closest('.so-leitor, svg')).filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.width < 40 && (e.textContent ?? '').trim().length > 12; }).map(e => (e.textContent ?? '').trim().slice(0, 30)));
  expect(espremidos).toEqual([]);
  await ctx.close();
});
test('nenhuma página usa palavra proibida, cita cliente ou diz que o produto roda em empresas', async ({ page }) => {
  for (const rota of [...ROTAS, ...ESTADOS]) {
    await page.goto(rota);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('body')).not.toContainText(/extraordin|soluções|inovador|\bmotor\b|\bCAIS\b|L&T|Paraíso|em operação|empresas reais/i);
  }
});
test('toda imagem de tela tem o aviso de dados demonstrativos por perto', async ({ page }) => {
  for (const rota of ['/', '/agroflow', '/crm-os', '/church-manager']) {
    await page.goto(rota);
    const telas = page.locator('figure.print img, .demo-quadro img');
    expect(await telas.count()).toBeGreaterThan(0);
    const semAviso = await telas.evaluateAll(imgs => imgs.filter(i => { const aviso = i.closest('figure.print, .modo-demo')!.querySelector<HTMLElement>('.aviso-demo'); return !aviso || aviso.getClientRects().length === 0 || getComputedStyle(aviso).visibility === 'hidden'; }).length);
    expect(semAviso).toBe(0);
  }
});
test('nenhuma página pede arquivo que não existe nem escreve erro no console', async ({ page }) => {
  const problemas: string[] = [];
  page.on('console', m => { if (m.type() === 'error') problemas.push(`console: ${m.text()}`); });
  page.on('pageerror', e => problemas.push(`erro: ${e.message}`));
  page.on('response', r => { if (r.status() >= 400 && new URL(r.url()).host === new URL(page.url()).host) problemas.push(`${r.status()}: ${r.url()}`); });
  for (const rota of ROTAS) {
    await page.goto(rota, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } });
  }
  expect(problemas).toEqual([]);
});
