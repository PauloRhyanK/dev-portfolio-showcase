import { expect, test } from '@playwright/test';

test('modo demonstração: conferir, resolver a dúvida, confirmar e enviar', async ({ page }) => {
  await page.goto('/p/agroflow');
  await expect(page.locator('#demonstracao').getByText('dados de exemplo').first()).toBeVisible();
  await expect(page.getByRole('tab', { name: /Conferir um pedido/ })).toHaveAttribute('aria-selected', 'true');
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
  await expect(page.locator('#para-quem')).toContainText('Distribuidoras de folhagens e hortaliças');
  await expect(page.locator('main')).not.toContainText(/em operação|novos clientes/i);
});
test('telas de funções ainda não prontas avisam "em desenvolvimento"', async ({ page }) => {
  await page.goto('/p/agroflow');
  await expect(page.getByRole('tab', { name: /Roteirização/ })).toContainText('em desenvolvimento');
  await expect(page.getByRole('tab', { name: /^02 Pedidos$|Pedidos/ }).first()).not.toContainText('em desenvolvimento');
});
test('o pedido de conversa abre o mapa já no segmento', async ({ page }) => {
  await page.goto('/p/agroflow');
  await page.locator('#conversa').getByRole('link', { name: 'Montar o mapa da minha operação' }).click();
  await expect(page).toHaveURL(/\/p\/mapa/);
  await expect(page.getByRole('radio', { name: 'uma distribuidora' })).toBeChecked();
});
