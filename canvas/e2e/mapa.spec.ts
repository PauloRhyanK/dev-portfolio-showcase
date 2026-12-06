import { expect, test } from '@playwright/test';

test('do primeiro passo ao envio, só com cliques', async ({ page }) => {
  await page.goto('/p/mapa');
  await page.getByRole('radio', { name: 'uma igreja' }).check();
  await page.getByRole('checkbox', { name: /entrada dos eventos/ }).check();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByRole('radio', { name: 'de 6 a 20' }).check();
  await expect(page.getByRole('heading', { name: 'Church Manager' })).toBeVisible();
  await expect(page.getByText('Check-in dos inscritos')).toBeVisible();
  await expect(page.getByLabel('Seu nome')).toBeVisible();
  await page.getByLabel('Seu nome').fill('Ana');
  await page.getByLabel('WhatsApp ou e-mail').fill('ana@exemplo.com');
  await page.getByRole('button', { name: 'Enviar meu mapa' }).click();
  await expect(page.getByTestId('mensagem')).toContainText('Olá, sou Ana.');
});
test('o contato não é pedido antes do resultado', async ({ page }) => {
  await page.goto('/p/mapa?estado=passo3');
  await expect(page.getByLabel('Seu nome')).toHaveCount(0);
});
test('quarto nó fica indisponível', async ({ page }) => {
  await page.goto('/p/mapa?tipo=agro');
  for (const n of [/WhatsApp, áudio/, /digita tudo/, /Somar o que comprar/]) await page.getByRole('checkbox', { name: n }).check();
  await expect(page.getByRole('checkbox', { name: /Montar a carga/ })).toBeDisabled();
});
test('trocar o tipo descarta os nós escolhidos', async ({ page }) => {
  await page.goto('/p/mapa?tipo=agro');
  await page.getByRole('checkbox', { name: /Somar o que comprar/ }).check();
  await page.getByRole('radio', { name: 'um time comercial' }).check();
  await page.getByRole('radio', { name: 'uma distribuidora' }).check(); // de volta: o nó antigo não pode reaparecer marcado
  await expect(page.getByRole('checkbox', { name: /Somar o que comprar/ })).not.toBeChecked();
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0);
});
test('?tipo preenche o passo 1 mas não apaga o que a pessoa mudou ao recarregar', async ({ page }) => {
  await page.goto('/p/mapa?tipo=agro');
  await expect(page.getByRole('radio', { name: 'uma distribuidora' })).toBeChecked();
  await page.getByRole('radio', { name: 'uma igreja' }).check();
  await page.reload();
  await expect(page.getByRole('radio', { name: 'uma igreja' })).toBeChecked();
});
test('os links de contato levam ao WhatsApp', async ({ page }) => {
  await page.goto('/p/mapa');
  await expect(page.getByRole('link', { name: 'Falar pelo WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+/);
  await expect(page.getByRole('link', { name: 'Marcar uma conversa' })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+\?text=/);
});
test('"outra" leva à porta seletiva, com o aviso de seleção', async ({ page }) => {
  await page.goto('/p/mapa?estado=resultado-porta');
  await expect(page.getByText('Isso ainda não é um produto pronto.')).toBeVisible();
  await expect(page.getByText('Nem todo projeto é aceito')).toBeVisible();
});
test('falha no registro avisa e mantém a mensagem', async ({ page }) => {
  await page.goto('/p/mapa?estado=envio-falhou');
  await expect(page.getByRole('alert')).toContainText('O envio agora depende da mensagem');
  await expect(page.getByTestId('mensagem')).toBeVisible();
});
test('recarregar retoma as respostas', async ({ page }) => {
  await page.goto('/p/mapa');
  await page.getByRole('radio', { name: 'um time comercial' }).check();
  await page.reload();
  await expect(page.getByRole('radio', { name: 'um time comercial' })).toBeChecked();
});
test('é operável só com o teclado', async ({ page }) => {
  await page.goto('/p/mapa');
  await page.getByRole('radio', { name: 'uma igreja' }).focus(); await page.keyboard.press('Space');
  await page.getByRole('checkbox', { name: /entrada dos eventos/ }).focus(); await page.keyboard.press('Space');
  await page.getByRole('button', { name: 'Continuar' }).focus(); await page.keyboard.press('Enter');
  await page.getByRole('radio', { name: 'até 5' }).focus(); await page.keyboard.press('Space');
  await expect(page.getByRole('heading', { name: 'Church Manager' })).toBeVisible();
});
test('WhatsApp e agenda ficam visíveis em todos os passos', async ({ page }) => {
  for (const e of ['passo1', 'passo2', 'passo3', 'resultado-produto']) {
    await page.goto(`/p/mapa?estado=${e}`);
    await expect(page.getByRole('link', { name: 'Falar pelo WhatsApp' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Marcar uma conversa' })).toBeVisible();
  }
});
