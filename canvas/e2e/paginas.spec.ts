import { expect, test } from '@playwright/test';

for (const [rota, promessa, passos] of [
  ['/p/crm-os', 'Clareza para cada decisão', 4],
  ['/p/church-manager', 'Da inscrição ao culto', 4],
] as const) test(`${rota}: sete blocos, promessa e roteiro da demonstração`, async ({ page }) => {
  await page.goto(rota);
  await expect(page.locator('main section')).toHaveCount(7);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(promessa);
  await expect(page.getByRole('button', { name: 'Anterior' })).toBeDisabled();
  for (let i = 1; i < passos; i++) await page.getByRole('button', { name: 'Próximo' }).click();
  await expect(page.getByRole('button', { name: 'Próximo' })).toBeDisabled();
});
test('CRM OS não menciona IA', async ({ page }) => {
  await page.goto('/p/crm-os');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('main')).not.toContainText(/\bIA\b/);
});
test('Método lista as dez etapas, cada uma com quem decide e quem executa', async ({ page }) => {
  await page.goto('/p/metodo');
  await expect(page.locator('[data-etapa]')).toHaveCount(10);
  await expect(page.locator('[data-etapa] [data-papel="decide"]')).toHaveCount(10);
  await expect(page.locator('[data-etapa] [data-papel="executa"]')).toHaveCount(10);
});
test('da home para um produto e de volta pelo cabeçalho', async ({ page }) => {
  await page.goto('/p/home');
  await page.getByRole('link', { name: 'Conhecer o Church Manager' }).click();
  await expect(page).toHaveURL(/church-manager/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Da inscrição ao culto');
  expect(await page.evaluate(() => window.scrollY)).toBeLessThan(50);
  await page.getByRole('link', { name: 'KusterTech' }).click();
  await expect(page).toHaveURL(/\/p\/home/);
});
test('Privacidade diz quais dados o mapa coleta', async ({ page }) => {
  await page.goto('/p/privacidade');
  for (const t of ['nome', 'WhatsApp ou e-mail', 'respostas do mapa']) await expect(page.locator('main')).toContainText(t);
});

test('trocar de produto pelo cabeçalho recomeça o roteiro', async ({ page, isMobile }) => {
  test.skip(isMobile, 'o cabeçalho do celular não lista os produtos');
  await page.goto('/p/crm-os');
  await page.getByRole('button', { name: 'Próximo' }).click();
  await page.getByRole('button', { name: 'Próximo' }).click();
  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Church Manager' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Da inscrição ao culto');
  await expect(page.getByText('Passo 1 de 4')).toBeVisible();
});
test('a transição nativa troca a página dentro do retorno de startViewTransition', async ({ page }) => {
  await page.addInitScript(() => {
    const d = document as unknown as { startViewTransition?: (f: () => void) => unknown };
    const original = d.startViewTransition?.bind(document);
    if (!original) return;
    d.startViewTransition = (f: () => void) => original(() => { f(); (window as unknown as { __trocou: boolean }).__trocou = document.querySelector('h1')?.textContent === 'Como um problema vira produto.'; });
  });
  await page.goto('/p/home');
  test.skip(!(await page.evaluate(() => 'startViewTransition' in document)), 'navegador sem a API');
  await page.getByRole('link', { name: 'Ver o método completo' }).click();
  await expect(page).toHaveURL(/\/p\/metodo/);
  expect(await page.evaluate(() => (window as unknown as { __trocou: boolean }).__trocou)).toBe(true);
});
test('textos do método e da home não vão além da spec', async ({ page }) => {
  await page.goto('/p/metodo');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('main')).not.toContainText('nasceram');
  await page.goto('/p/home');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('main')).not.toContainText('atende chamados');
  await expect(page.getByRole('link', { name: 'Falar pelo WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+/);
});
