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
