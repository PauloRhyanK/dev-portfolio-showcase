import { expect, test } from '@playwright/test';

test('conferir, resolver a dúvida, confirmar e enviar', async ({ page }) => {
  await page.goto('/p/agroflow');
  await expect(page.getByText('dados de exemplo').first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Confirmar pedido' })).toBeDisabled();
  await page.getByRole('button', { name: 'Responder: 6 caixas' }).click();
  await page.getByRole('button', { name: 'Confirmar pedido' }).click();
  await page.getByRole('button', { name: 'Enviar para o sistema da empresa' }).click();
  await expect(page.getByRole('heading', { name: 'Compra por produto' })).toBeVisible();
  await expect(page.getByRole('row', { name: /couve.*6.*cx/ })).toBeVisible();
});
test('a página tem os sete blocos e separa "hoje" de "a caminho"', async ({ page }) => {
  await page.goto('/p/agroflow');
  await expect(page.locator('main section')).toHaveCount(7);
  await expect(page.locator('#hoje-e-a-caminho').getByRole('heading', { name: 'Hoje' })).toBeVisible();
  await expect(page.locator('#hoje-e-a-caminho').getByRole('heading', { name: 'A caminho' })).toBeVisible();
  await expect(page.getByText('70%')).toBeVisible(); await expect(page.getByText('100%')).toBeVisible();
});
test('o pedido de conversa abre o mapa já no segmento', async ({ page }) => {
  await page.goto('/p/agroflow');
  await page.locator('#conversa').getByRole('link', { name: 'Montar o mapa da minha operação' }).click();
  await expect(page).toHaveURL(/\/p\/mapa/);
  await expect(page.getByRole('radio', { name: 'uma distribuidora' })).toBeChecked();
});
test('a prova do AgroFlow na home resolve a dúvida do pedido', async ({ page }) => {
  await page.goto('/p/home');
  await page.locator('#tres-provas').getByRole('button', { name: 'Responder: 6 caixas' }).click();
  await expect(page.locator('#tres-provas').getByText('6 cx')).toBeVisible();
});
