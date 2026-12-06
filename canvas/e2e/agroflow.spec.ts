import { expect, test } from '@playwright/test';

test('modo demonstração: conferir, resolver a dúvida, confirmar e enviar', async ({ page }) => {
  await page.goto('/p/agroflow');
  await expect(page.locator('#demonstracao .aviso-demo').first()).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Conferir um pedido' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('button', { name: 'Confirmar pedido' })).toBeDisabled();
  await page.getByRole('button', { name: 'Responder: 6 caixas' }).click();
  await page.getByRole('button', { name: 'Confirmar pedido' }).click();
  await page.getByRole('button', { name: 'Enviar para o sistema da empresa' }).click();
  await expect(page.getByRole('heading', { name: 'Compra por produto' })).toBeVisible();
  await expect(page.getByRole('row', { name: /couve.*6.*cx/ })).toBeVisible();
});
test('a página tem seis blocos, com pouco texto e o topo escuro como a abertura', async ({ page }) => {
  await page.goto('/p/agroflow');
  await expect(page.locator('main section')).toHaveCount(6);
  await expect(page.locator('main')).not.toContainText(/em operação|novos clientes/i);
  const cor = (seletor: string) => page.locator(seletor).evaluate(el => getComputedStyle(el).backgroundColor);
  expect(await cor('#promessa')).toBe('rgb(11, 17, 32)');
  await expect(page.locator('.dir-topo')).toHaveCSS('color', 'rgb(245, 247, 250)'); // topo escuro com texto claro, como a abertura
  expect(await page.locator('main').evaluate(el => (el as HTMLElement).innerText.split(/\s+/).length)).toBeLessThan(230);
});
test('o problema é um desenho de antes e depois', async ({ page }) => {
  await page.goto('/p/agroflow');
  const fluxo = page.locator('#no .fluxo');
  await expect(fluxo.locator('.fluxo-no[data-tom="problema"]')).toHaveCount(5);
  await expect(fluxo.locator('.fluxo-no[data-tom="produto"]')).toHaveCount(4);
  await expect(fluxo.getByRole('img')).toHaveAccessibleName(/Antes: Áudio.*Com o AgroFlow: WhatsApp/);
});
test('funções prontas e a caminho aparecem separadas', async ({ page }) => {
  await page.goto('/p/agroflow');
  await expect(page.getByRole('list', { name: 'Funções prontas' }).getByRole('listitem')).toHaveCount(7);
  await expect(page.getByRole('list', { name: 'A caminho' })).toContainText('Estoque');
});
test('telas de funções ainda não prontas avisam "em desenvolvimento"', async ({ page }) => {
  await page.goto('/p/agroflow');
  await page.getByRole('tab', { name: 'Roteirização, em desenvolvimento' }).click();
  await expect(page.locator('.demo-legenda')).toContainText('em desenvolvimento');
  await page.getByRole('tab', { name: 'Pedidos' }).click();
  await expect(page.locator('.demo-legenda')).not.toContainText('em desenvolvimento');
});
test('o pedido de conversa abre o mapa já no segmento', async ({ page }) => {
  await page.goto('/p/agroflow');
  await page.locator('#conversa').getByRole('link', { name: 'Montar o mapa da minha operação' }).click();
  await expect(page).toHaveURL(/\/p\/mapa/);
  await expect(page.getByRole('radio', { name: 'uma distribuidora' })).toBeChecked();
});
