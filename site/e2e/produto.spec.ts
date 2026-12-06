import { expect, test, type Page } from '@playwright/test';

/** Abre a página e espera a ilha da demonstração ficar interativa (ela só hidrata quando aparece na tela). */
async function abrir(page: Page, rota: string) {
  await page.goto(rota);
  await page.locator('.modo-demo').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => !document.querySelector('#demonstracao astro-island[ssr]'));
}

test('AgroFlow: conferir, resolver a dúvida, confirmar e enviar', async ({ page }) => {
  await abrir(page, '/agroflow');
  await expect(page.locator('#demonstracao .aviso-demo').first()).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Conferir um pedido' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('button', { name: 'Confirmar pedido' })).toBeDisabled();
  await page.getByRole('button', { name: 'Responder: 6 caixas' }).click();
  await page.getByRole('button', { name: 'Confirmar pedido' }).click();
  await page.getByRole('button', { name: 'Enviar para o sistema da empresa' }).click();
  await expect(page.getByRole('heading', { name: 'Compra por produto' })).toBeVisible();
  await expect(page.getByRole('row', { name: /couve.*6.*cx/ })).toBeVisible();
});
test('AgroFlow: seis blocos, pouco texto e o topo escuro como a abertura', async ({ page }) => {
  await page.goto('/agroflow');
  await expect(page.locator('main section')).toHaveCount(6);
  await expect(page.locator('main')).not.toContainText(/em operação|novos clientes/i);
  await expect(page.locator('#promessa')).toHaveCSS('background-color', 'rgb(11, 17, 32)');
  await expect(page.locator('.dir-topo')).toHaveCSS('color', 'rgb(245, 247, 250)');
  expect(await page.locator('main').evaluate(el => (el as HTMLElement).innerText.split(/\s+/).length)).toBeLessThan(230);
});
test('o problema é um desenho de antes e depois', async ({ page }) => {
  await page.goto('/agroflow');
  const fluxo = page.locator('#no .fluxo');
  await expect(fluxo.locator('.fluxo-no[data-tom="problema"]:visible')).toHaveCount(5);
  await expect(fluxo.locator('.fluxo-no[data-tom="produto"]:visible')).toHaveCount(4);
  await expect(fluxo.getByRole('img')).toHaveAccessibleName(/Antes: Áudio.*Com o AgroFlow: WhatsApp/);
});
test('funções prontas e a caminho aparecem separadas', async ({ page }) => {
  await page.goto('/agroflow');
  await expect(page.getByRole('list', { name: 'Funções prontas' }).getByRole('listitem')).toHaveCount(7);
  await expect(page.getByRole('list', { name: 'A caminho' })).toContainText('Estoque');
  await page.goto('/crm-os');
  for (const item of ['Callbox integrado', 'Marketing e tráfego pago', 'WhatsApp direto']) await expect(page.getByRole('list', { name: 'A caminho' })).toContainText(item);
});
test('telas de funções ainda não prontas avisam "em desenvolvimento"', async ({ page }) => {
  await abrir(page, '/agroflow');
  await page.getByRole('tab', { name: 'Roteirização, em desenvolvimento' }).click();
  await expect(page.locator('.demo-legenda')).toContainText('em desenvolvimento');
  await page.getByRole('tab', { name: 'Pedidos' }).click();
  await expect(page.locator('.demo-legenda')).not.toContainText('em desenvolvimento');
});
test('o pedido de conversa leva ao mapa já com o segmento', async ({ page }) => {
  await page.goto('/agroflow');
  await expect(page.locator('#conversa').getByRole('link', { name: 'Montar o mapa da minha operação' })).toHaveAttribute('href', '/mapa?tipo=agro');
});
for (const [rota, promessa, telas] of [
  ['/crm-os', 'Clareza para cada decisão', 6],
  ['/church-manager', 'Da inscrição ao culto', 9],
] as const) test(`${rota}: seis blocos, promessa e modo demonstração com telas reais`, async ({ page }) => {
  await abrir(page, rota);
  await expect(page.locator('main section')).toHaveCount(6);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(promessa);
  const demo = page.locator('.modo-demo');
  await demo.scrollIntoViewIfNeeded();
  await expect(demo.getByRole('tab')).toHaveCount(telas);
  await expect(demo.getByRole('button', { name: 'Tela anterior' })).toBeDisabled();
  for (let i = 1; i < telas; i++) {
    await demo.getByRole('button', { name: 'Próxima tela' }).click();
    await expect(demo).toHaveAttribute('data-tela', String(i + 1));
    await expect(demo.locator('img.demo-tela')).toHaveAttribute('src', /\.webp$/);
    await expect.poll(() => demo.locator('img.demo-tela').evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  await expect(demo.getByRole('button', { name: 'Próxima tela' })).toBeDisabled();
});
test('toda demonstração avisa que os dados são demonstrativos', async ({ page }) => {
  for (const rota of ['/agroflow', '/crm-os', '/church-manager']) {
    await abrir(page, rota);
    await expect(page.locator('#promessa .aviso-demo')).toHaveText('dados demonstrativos');
    await expect(page.locator('.demo-legenda .aviso-demo').first()).toHaveText('dados demonstrativos');
    await page.locator('.modo-demo').getByRole('button', { name: 'Próxima tela' }).first().click();
    await expect(page.locator('.demo-legenda .aviso-demo').first()).toBeVisible();
  }
});
test('modo demonstração: a galeria cabe na tela e abre em tela cheia', async ({ page }) => {
  await abrir(page, '/church-manager');
  const demo = page.locator('.modo-demo');
  await demo.getByRole('tab', { name: 'Ponte: culto ao vivo' }).click();
  await expect(demo.locator('.demo-legenda strong').first()).toHaveText('Ponte: culto ao vivo');
  await demo.locator('.demo-quadro').first().scrollIntoViewIfNeeded();
  const quadro = (await demo.locator('.demo-quadro').first().boundingBox())!;
  const tela = page.viewportSize()!;
  expect(quadro.height).toBeLessThan(tela.height * 0.72);
  for (const seta of await demo.locator('.demo-seta').all()) { const s = (await seta.boundingBox())!; expect(s.x >= 0 && s.x + s.width <= tela.width).toBe(true); expect(s.x + s.width <= quadro.x + 1 || s.x >= quadro.x + quadro.width - 1).toBe(true); }
  await demo.getByRole('button', { name: 'Abrir demonstração' }).click();
  const cheia = page.locator('dialog.demo-cheia');
  await expect(cheia).toBeVisible();
  await expect(cheia.locator('.aviso-demo')).toBeVisible();
  await cheia.getByRole('button', { name: 'Próxima tela' }).click();
  await expect(cheia.locator('.demo-legenda strong')).toHaveText('Ponte: estúdio de luz');
  await page.keyboard.press('Escape');
  await expect(cheia).toBeHidden();
  await expect(demo).toHaveAttribute('data-tela', '9');
});
test('modo demonstração: as setas do teclado trocam de tela', async ({ page }) => {
  await abrir(page, '/crm-os');
  const demo = page.locator('.modo-demo');
  await demo.scrollIntoViewIfNeeded();
  await expect(demo.getByRole('tab').first()).toHaveAttribute('tabindex', '0');
  await page.waitForFunction(() => !document.querySelector('#demonstracao astro-island[ssr]'));
  await demo.getByRole('tab').first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(demo).toHaveAttribute('data-tela', '2');
  await page.keyboard.press('ArrowLeft');
  await expect(demo).toHaveAttribute('data-tela', '1');
});
test('CRM OS não menciona IA', async ({ page }) => {
  await page.goto('/crm-os');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('main')).not.toContainText(/\bIA\b/);
});
test('"como é começar" diz que não precisa de tudo de uma vez', async ({ page }) => {
  await page.goto('/crm-os');
  await expect(page.locator('#implantacao .degrau')).toHaveCount(3);
  await expect(page.locator('#implantacao')).toContainText('Você não precisa de tudo de uma vez.');
  await expect(page.locator('#implantacao')).toContainText('com você em cada passo');
});
test('da home para um produto e de volta pelo cabeçalho', async ({ page }) => {
  await page.goto('/?sem-abertura');
  await page.getByRole('link', { name: 'Ver o Church Manager em modo demonstração' }).click();
  await expect(page).toHaveURL(/church-manager/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Da inscrição ao culto');
  await expect(page.locator('#demonstracao')).toBeInViewport();
  await page.getByRole('link', { name: 'KusterTech' }).first().click();
  await expect(page).toHaveURL(/localhost:\d+\/$/);
});
test('trocar de produto pelo cabeçalho recomeça a demonstração', async ({ page, isMobile }) => {
  test.skip(isMobile, 'o cabeçalho do celular não lista os produtos');
  await abrir(page, '/crm-os');
  const demo = page.locator('.modo-demo');
  await demo.scrollIntoViewIfNeeded();
  await demo.getByRole('button', { name: 'Próxima tela' }).click();
  await expect(demo).toHaveAttribute('data-tela', '2');
  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Church Manager' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Da inscrição ao culto');
  await expect(page.locator('.modo-demo')).toHaveAttribute('data-tela', '1');
  await expect(page.locator('.modo-demo').getByRole('tab')).toHaveCount(9);
});
test('link direto com âncora abre no modo demonstração', async ({ page }) => {
  await page.goto('/crm-os#demonstracao');
  await expect(page.locator('#demonstracao')).toBeInViewport();
});
test('sem JavaScript: abertura, antes e depois, primeira tela e funções aparecem', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/church-manager');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Da inscrição ao culto');
  await expect(page.locator('#no svg:visible').first()).toBeVisible();
  await expect(page.locator('#demonstracao img').first()).toBeVisible();
  await expect(page.getByRole('list', { name: 'Funções prontas' }).getByRole('listitem')).toHaveCount(9);
  await ctx.close();
});
test('imagem que não carrega não desmonta a galeria', async ({ page }) => {
  await page.route(/funil.*\.webp/, rota => rota.abort());
  await abrir(page, '/crm-os');
  const demo = page.locator('.modo-demo');
  await demo.scrollIntoViewIfNeeded();
  await expect(demo.locator('.demo-legenda strong').first()).toHaveText('Funil');
  await expect(demo.locator('.aviso-demo').first()).toBeVisible();
  expect((await demo.locator('.demo-quadro').first().boundingBox())!.height).toBeGreaterThan(120);
  await demo.getByRole('button', { name: 'Próxima tela' }).first().click();
  await expect(demo).toHaveAttribute('data-tela', '2');
});
test('rota de produto que não existe devolve a página 404', async ({ page }) => {
  const resposta = await page.goto('/produto-que-nao-existe');
  expect(resposta!.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Esta página não existe.');
});
