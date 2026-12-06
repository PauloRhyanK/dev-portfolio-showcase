import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('estudo de direção: título, três objetos conversando e a prova em fundo escuro', async ({ page }) => {
  await page.goto('/p/direcao?sem-abertura');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('O complexo, naturalmente simples.');
  for (const legenda of ['folha de separação', 'conversa', 'pedido conferido']) await expect(page.locator('.colagem').getByText(legenda, { exact: false }).first()).toBeAttached();
  await expect(page.locator('#prova-agroflow')).toHaveCSS('background-color', 'rgb(11, 29, 26)');
  await expect(page.locator('.sinal').first()).toBeAttached();
});
test('estudo de direção: sem rolagem horizontal e com contraste AA', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/p/direcao?sem-abertura');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(r.violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(' | ')}`)).toEqual([]);
});
test('estudo de direção: movimento reduzido mostra tudo sem abertura', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/p/direcao');
  await expect(page.locator('.abertura-cortina')).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
  for (const el of await page.locator('[data-reveal]').all()) await expect(el).not.toHaveCSS('opacity', '0');
});
test('estudo de direção: a abertura sai sozinha e libera a página', async ({ page }) => {
  await page.goto('/p/direcao');
  await expect(page.locator('.abertura-cortina')).toHaveCount(0, { timeout: 5000 });
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
});
