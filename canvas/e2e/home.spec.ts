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
