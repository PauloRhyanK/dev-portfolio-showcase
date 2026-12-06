import { expect, test } from '@playwright/test';

test('o método é um ciclo desenhado, sem a palavra "motor"', async ({ page }) => {
  await page.goto('/metodo');
  const ciclo = page.locator('#etapas .ciclo');
  await expect(ciclo.locator('.ciclo-no:visible')).toHaveCount(6);
  await expect(ciclo.locator('.ciclo-no[data-quem="pessoa"]:visible')).toHaveCount(3);
  await expect(ciclo.locator('.ciclo-seta:visible')).toHaveCount(6);
  await expect(ciclo.getByRole('img')).toHaveAccessibleName(/o ciclo recomeça/);
  await expect(page.locator('main')).toContainText('Seu produto');
  await expect(page.locator('main')).not.toContainText(/motor|nasceram/i);
  expect(await page.locator('main').evaluate(el => { const c = el.cloneNode(true) as HTMLElement; c.querySelectorAll('.so-leitor').forEach(e => e.remove()); document.body.append(c); const n = c.innerText.split(/\s+/).length; c.remove(); return n; })).toBeLessThan(150);
});
test('o ciclo se anima: um ponto dá a volta; sem movimento, não', async ({ page }) => {
  await page.goto('/metodo');
  await page.locator('#etapas .ciclo').scrollIntoViewIfNeeded();
  await expect(page.locator('#etapas .ciclo-ponto:visible')).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.locator('#etapas .ciclo-no:visible').first()).toBeVisible();
  await expect(page.locator('#etapas .ciclo-ponto')).toHaveCount(0);
});
test('o fim do método leva direto ao WhatsApp e ao mapa', async ({ page }) => {
  await page.goto('/metodo');
  await expect(page.locator('#chamada').getByRole('link', { name: 'Falar pelo WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+/);
  await expect(page.locator('#chamada').getByRole('link', { name: 'Montar o mapa da minha operação' })).toHaveAttribute('href', '/mapa');
});
test('sem JavaScript: o ciclo do método aparece desenhado, com os seis passos', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/metodo');
  await expect(page.locator('#etapas .ciclo-no:visible')).toHaveCount(6);
  await ctx.close();
});
test('Privacidade diz quais dados o mapa coleta', async ({ page }) => {
  await page.goto('/privacidade');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('O que fazemos com os seus dados.');
  for (const t of ['nome', 'WhatsApp ou e-mail', 'respostas do mapa']) await expect(page.locator('main')).toContainText(t);
  await expect(page.locator('main')).not.toContainText(/rascunho|protótipo/i);
});
test('a página 404 leva de volta à home e aos produtos', async ({ page }) => {
  await page.goto('/nao-existe');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('main').getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/');
  await expect(page.getByRole('contentinfo').getByRole('link', { name: 'AgroFlow' })).toHaveAttribute('href', '/agroflow');
});
test('a transição nativa troca a página dentro do retorno de startViewTransition', async ({ page }) => {
  await page.goto('/?sem-abertura');
  test.skip(!(await page.evaluate(() => 'startViewTransition' in document)), 'navegador sem a API');
  await page.evaluate(() => { (window as unknown as { __mesma: boolean }).__mesma = true; });
  await page.getByRole('link', { name: 'Ver o método' }).click();
  await expect(page).toHaveURL(/\/metodo$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Um ciclo que não para.');
  expect(await page.evaluate(() => (window as unknown as { __mesma?: boolean }).__mesma)).toBe(true); // a página trocou sem recarregar o documento
});
