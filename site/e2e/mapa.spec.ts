import { expect, test, type Page } from '@playwright/test';

/** Abre o mapa e espera a ilha ficar interativa, com as respostas salvas já aplicadas. */
async function abrir(page: Page, rota: string) {
  await page.goto(rota);
  await expect(page.locator('.mapa-ilha')).toHaveAttribute('data-pronto', 'true');
}

test('do primeiro passo ao envio, só com cliques', async ({ page }) => {
  await abrir(page, '/mapa');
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
  await abrir(page, '/mapa?estado=passo3');
  await expect(page.getByLabel('Seu nome')).toHaveCount(0);
});
test('quarto nó fica indisponível', async ({ page }) => {
  await abrir(page, '/mapa?tipo=agro');
  for (const n of [/WhatsApp, áudio/, /digita tudo/, /Somar o que comprar/]) await page.getByRole('checkbox', { name: n }).check();
  await expect(page.getByRole('checkbox', { name: /Montar a carga/ })).toBeDisabled();
});
test('trocar o tipo descarta os nós escolhidos', async ({ page }) => {
  await abrir(page, '/mapa?tipo=agro');
  await page.getByRole('checkbox', { name: /Somar o que comprar/ }).check();
  await page.getByRole('radio', { name: 'um time comercial' }).check();
  await page.getByRole('radio', { name: 'uma distribuidora' }).check(); // de volta: o nó antigo não pode reaparecer marcado
  await expect(page.getByRole('checkbox', { name: /Somar o que comprar/ })).not.toBeChecked();
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0);
});
test('?tipo preenche o passo 1 mas não apaga o que a pessoa mudou ao recarregar', async ({ page }) => {
  await abrir(page, '/mapa?tipo=agro');
  await expect(page.getByRole('radio', { name: 'uma distribuidora' })).toBeChecked();
  await page.getByRole('radio', { name: 'uma igreja' }).check();
  await page.reload();
  await expect(page.locator('.mapa-ilha')).toHaveAttribute('data-pronto', 'true');
  await expect(page.getByRole('radio', { name: 'uma igreja' })).toBeChecked();
});
test('os links de contato levam ao WhatsApp', async ({ page }) => {
  await abrir(page, '/mapa');
  await expect(page.getByRole('link', { name: 'Falar pelo WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+/);
  await expect(page.getByRole('link', { name: 'Marcar uma conversa' })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+\?text=/);
});
test('"outra" não assusta: mostra a base que já está pronta', async ({ page }) => {
  await abrir(page, '/mapa?estado=resultado-porta');
  await expect(page.getByRole('heading', { name: 'Dá para construir.' })).toBeVisible();
  await expect(page.getByText('Você não começa do zero.')).toBeVisible();
  await expect(page.getByRole('list', { name: 'Peças prontas' }).getByRole('listitem')).toHaveCount(6);
  await expect(page.locator('main')).not.toContainText(/algo novo|nem todo projeto|ainda não é um produto|ainda não existe/i);
});
test('o desenho ganha um nó a cada problema marcado e se desfaz no resultado', async ({ page }) => {
  await abrir(page, '/mapa?tipo=agro');
  const no = page.locator('.no-visual');
  await expect(no).toHaveAttribute('data-nos', '0');
  const reta = await no.locator('path').first().getAttribute('d');
  await page.getByRole('checkbox', { name: /WhatsApp, áudio/ }).check();
  await expect(no).toHaveAttribute('data-nos', '1');
  const um = await no.locator('path').first().getAttribute('d');
  await page.getByRole('checkbox', { name: /digita tudo/ }).check();
  await expect(no).toHaveAttribute('data-nos', '2');
  const dois = await no.locator('path').first().getAttribute('d');
  expect(um!.length).toBeGreaterThan(reta!.length * 5);
  expect(dois!.length).toBeGreaterThan(um!.length * 1.5);
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByRole('radio', { name: 'de 6 a 20' }).check();
  await expect(no).toHaveAttribute('data-resolvido', 'true');
  await expect(no.locator('.no-certo')).toHaveCount(2);
});
test('no resultado, cada problema fica na mesma linha do que já existe para ele', async ({ page, isMobile }) => {
  test.skip(isMobile, 'no celular os dois ficam empilhados de propósito');
  await abrir(page, '/mapa?estado=resultado-produto');
  await expect(page.locator('.linhas li').first()).toHaveCSS('display', 'grid'); // espera o estilo chegar antes de medir
  await page.evaluate(() => document.fonts.ready);
  // mede as duas pontas de cada linha no mesmo instante, para a página não se mexer entre uma medida e a outra
  const desvios = await page.locator('.linhas li').evaluateAll(itens => itens.map(li => {
    const a = li.querySelector('.linha-problema')!.getBoundingClientRect(), b = li.querySelector('strong')!.getBoundingClientRect();
    return Math.abs((a.y + a.height / 2) - (b.y + b.height / 2));
  }));
  expect(desvios.length).toBeGreaterThan(1);
  for (const d of desvios) expect(d).toBeLessThan(16);
});
test('quem é do segmento recebe o produto mesmo marcando só o que está a caminho', async ({ page }) => {
  await abrir(page, '/mapa?tipo=agro');
  await page.getByRole('checkbox', { name: /sobrou e o que faltou/ }).check();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByRole('radio', { name: 'até 5' }).check();
  await expect(page.getByRole('heading', { name: 'AgroFlow' })).toBeVisible();
  await expect(page.locator('.linhas')).toContainText('A caminho');
});
test('falha no registro: o envio avisa e a mensagem do WhatsApp continua lá', async ({ page }) => {
  await abrir(page, '/mapa?estado=resultado-produto&envio=falha');
  await page.getByLabel('WhatsApp ou e-mail').fill('ana@exemplo.com');
  await page.getByRole('button', { name: 'Enviar meu mapa' }).click();
  await expect(page.getByRole('alert')).toContainText('O envio agora depende da mensagem');
  await expect(page.getByRole('link', { name: 'Abrir no WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+\?text=/);
});
test('falha no registro avisa e mantém a mensagem', async ({ page }) => {
  await abrir(page, '/mapa?estado=envio-falhou');
  await expect(page.getByRole('alert')).toContainText('O envio agora depende da mensagem');
  await expect(page.getByTestId('mensagem')).toBeVisible();
});
test('recarregar retoma as respostas', async ({ page }) => {
  await abrir(page, '/mapa');
  await page.getByRole('radio', { name: 'um time comercial' }).check();
  await page.reload();
  await expect(page.locator('.mapa-ilha')).toHaveAttribute('data-pronto', 'true');
  await expect(page.getByRole('radio', { name: 'um time comercial' })).toBeChecked();
});
test('é operável só com o teclado', async ({ page }) => {
  await abrir(page, '/mapa');
  await page.getByRole('radio', { name: 'uma igreja' }).focus(); await page.keyboard.press('Space');
  await page.getByRole('checkbox', { name: /entrada dos eventos/ }).focus(); await page.keyboard.press('Space');
  await page.getByRole('button', { name: 'Continuar' }).focus(); await page.keyboard.press('Enter');
  await page.getByRole('radio', { name: 'até 5' }).focus(); await page.keyboard.press('Space');
  await expect(page.getByRole('heading', { name: 'Church Manager' })).toBeVisible();
});
test('WhatsApp e agenda ficam visíveis em todos os passos', async ({ page }) => {
  for (const e of ['passo1', 'passo2', 'passo3', 'resultado-produto']) {
    await abrir(page, `/mapa?estado=${e}`);
    await expect(page.getByRole('link', { name: 'Falar pelo WhatsApp' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Marcar uma conversa' })).toBeVisible();
  }
});
test('sem JavaScript: a página explica o mapa e oferece o WhatsApp', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/mapa');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mapa da operação');
  await expect(page.getByRole('link', { name: 'Falar pelo WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+/);
  await expect(page.getByRole('radio').first()).toBeVisible(); // o primeiro passo já vem no HTML
  await ctx.close();
});
test('chegar da página de produto preenche o tipo e tira o parâmetro da URL', async ({ page }) => {
  await page.goto('/crm-os');
  await page.locator('#conversa').getByRole('link', { name: 'Montar o mapa da minha operação' }).click();
  await expect(page.getByRole('radio', { name: 'um time comercial' })).toBeChecked();
  await expect(page).toHaveURL(/\/mapa$/);
});
