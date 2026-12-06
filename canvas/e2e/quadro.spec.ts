import { expect, test } from '@playwright/test';

test('o quadro mostra os seis grupos e carrega as pranchas', async ({ page }) => {
  await page.goto('/');
  for (const g of ['Mapa do site', 'Páginas', 'Storyboard do fio', 'Estados do mapa', 'Fluxo de conversão', 'Sistema visual'])
    await expect(page.getByRole('heading', { name: g, exact: true })).toBeAttached();
  await expect(page.locator('iframe').first()).toBeAttached();
});
test('o índice leva a um grupo', async ({ page }) => {
  await page.goto('/');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  const titulo = page.getByRole('heading', { name: 'Estados do mapa', exact: true });
  expect((await titulo.boundingBox())!.y).toBeGreaterThan(400); // no zoom inicial fica lá embaixo
  await page.getByRole('button', { name: 'Estados do mapa' }).click();
  await expect.poll(async () => (await titulo.boundingBox())!.y).toBeLessThan(220); // o índice traz o grupo para o topo
});
test('abrir uma prancha leva à página do site em tela cheia', async ({ page }) => {
  test.slow(); // o quadro carrega dezenas de páginas; com a suíte toda em paralelo a nova aba demora
  await page.emulateMedia({ reducedMotion: 'reduce' }); // o quadro salta para o grupo sem animar
  await page.goto('/');
  await page.getByRole('button', { name: 'Páginas' }).click();
  // O quadro reposiciona num quadro de animação seguinte: espera o grupo parar no topo antes de clicar na prancha.
  const grupo = page.getByRole('heading', { name: 'Páginas', exact: true });
  await expect.poll(async () => (await grupo.boundingBox())!.y).toBeLessThan(220);
  const link = page.getByRole('link', { name: 'Abrir Home (computador)' });
  let antes = -1;
  await expect.poll(async () => { const y = (await link.boundingBox())!.y; const parado = y === antes; antes = y; return parado; }).toBe(true);
  const [nova] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link', { name: 'Abrir Home (computador)' }).click()]);
  await expect(nova).toHaveURL('http://localhost:4331/');
  await expect(nova.getByRole('heading', { level: 1 })).toHaveText('O complexo, naturalmente simples.');
});
test('a prancha de sistema visual troca o par de fontes', async ({ page }) => {
  await page.goto('/p/sistema-visual?tipo=b');
  await expect(page.locator('html')).toHaveAttribute('data-tipo', 'b');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('font-family', /Archivo/);
  await page.getByRole('button', { name: /Schibsted/ }).click();
  await expect(page.locator('html')).toHaveAttribute('data-tipo', 'c');
});

test('as pranchas só carregam quando chegam perto da tela', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const total = await page.locator('.prancha-moldura').count();
  await page.getByRole('button', { name: 'Estados do mapa' }).click();
  await expect(page.locator('.prancha-moldura[data-carregada="true"] iframe').first()).toBeAttached();
  expect(await page.locator('iframe').count()).toBeLessThan(total);
});

test('trazer uma prancha para a vista não desloca o quadro', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Páginas' }).click();
  const grupo = page.getByRole('heading', { name: 'Páginas', exact: true });
  await expect.poll(async () => (await grupo.boundingBox())!.y).toBeLessThan(220);
  const antes = (await grupo.boundingBox())!.y;
  await page.getByRole('link', { name: 'Abrir Privacidade (celular)' }).evaluate(el => el.scrollIntoView()); // a última prancha da fileira
  await page.getByRole('link', { name: 'Abrir Home (computador)' }).focus();
  expect((await grupo.boundingBox())!.y).toBe(antes);
});
