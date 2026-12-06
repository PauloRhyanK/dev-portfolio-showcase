import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PAGINAS_P = ['/p/home', '/p/agroflow', '/p/crm-os', '/p/church-manager', '/p/metodo', '/p/mapa', '/p/mapa?estado=resultado-produto', '/p/mapa?estado=envio-falhou', '/p/privacidade'];

for (const rota of PAGINAS_P) {
  test(`${rota} não rola na horizontal`, async ({ page }) => {
    await page.goto(rota);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
  test(`${rota} passa na verificação de acessibilidade AA`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' }); // mede o estado final, não o meio de uma entrada
    await page.goto(rota);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(r.violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(' | ')}`)).toEqual([]);
  });
  test(`${rota} mostra o h1 logo e nunca escondido`, async ({ page }) => {
    await page.goto(rota, { waitUntil: 'domcontentloaded' });
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toBeVisible({ timeout: 1000 });
    await expect(h1).not.toHaveCSS('opacity', '0');
  });
}
test('nenhuma página usa palavra proibida', async ({ page }) => {
  for (const rota of PAGINAS_P) {
    await page.goto(rota);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('body')).not.toContainText(/extraordin|soluções|inovador|\bCAIS\b|L&T|Paraíso/i);
  }
});
