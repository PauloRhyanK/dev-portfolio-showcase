import { expect, test } from '@playwright/test';

for (const [rota, promessa, telas] of [
  ['/p/crm-os', 'Clareza para cada decisão', 6],
  ['/p/church-manager', 'Da inscrição ao culto', 9],
] as const) test(`${rota}: seis blocos, promessa e modo demonstração com telas reais`, async ({ page }) => {
  await page.goto(rota);
  await expect(page.locator('main section')).toHaveCount(6);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(promessa);
  const demo = page.locator('.modo-demo');
  await expect(demo.getByRole('tab')).toHaveCount(telas);
  await expect(demo.getByRole('button', { name: 'Tela anterior' })).toBeDisabled();
  for (let i = 1; i < telas; i++) {
    await demo.getByRole('button', { name: 'Próxima tela' }).click();
    await expect(demo).toHaveAttribute('data-tela', String(i + 1));
    await expect.poll(() => demo.locator('img.demo-tela').evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  await expect(demo.getByRole('button', { name: 'Próxima tela' })).toBeDisabled();
});
test('toda demonstração avisa que os dados são demonstrativos', async ({ page }) => {
  for (const rota of ['/p/agroflow', '/p/crm-os', '/p/church-manager']) {
    await page.goto(rota);
    await expect(page.locator('#promessa .aviso-demo')).toHaveText('dados demonstrativos');
    await expect(page.locator('.demo-legenda .aviso-demo').first()).toHaveText('dados demonstrativos');
    await page.locator('.modo-demo').getByRole('button', { name: 'Próxima tela' }).first().click();
    await expect(page.locator('.demo-legenda .aviso-demo').first()).toBeVisible();
  }
  await page.goto('/p/home?sem-abertura');
  await expect(page.locator('#emaranhado .colagem .aviso-demo')).toHaveCount(3);
  await expect(page.locator('#tres-provas .aviso-demo')).toHaveCount(3);
});
test('modo demonstração: a galeria cabe na tela e abre em tela cheia', async ({ page }) => {
  await page.goto('/p/church-manager');
  const demo = page.locator('.modo-demo');
  await demo.getByRole('tab', { name: 'Ponte: culto ao vivo' }).click();
  await expect(demo.locator('.demo-legenda strong').first()).toHaveText('Ponte: culto ao vivo');
  await demo.locator('.demo-quadro').first().scrollIntoViewIfNeeded();
  const quadro = (await demo.locator('.demo-quadro').first().boundingBox())!;
  const tela = page.viewportSize()!;
  expect(quadro.height).toBeLessThan(tela.height * 0.72); // a tela inteira da demonstração aparece sem rolar
  for (const seta of await demo.locator('.demo-seta').all()) { const s = (await seta.boundingBox())!; expect(s.x >= 0 && s.x + s.width <= tela.width).toBe(true); expect(s.x + s.width <= quadro.x + 1 || s.x >= quadro.x + quadro.width - 1).toBe(true); } // setas fora da imagem, nunca cortadas
  await demo.getByRole('button', { name: 'Abrir demonstração' }).click();
  const cheia = page.locator('dialog.demo-cheia');
  await expect(cheia).toBeVisible();
  await expect(cheia.locator('.aviso-demo')).toBeVisible();
  await cheia.getByRole('button', { name: 'Próxima tela' }).click();
  await expect(cheia.locator('.demo-legenda strong')).toHaveText('Ponte: estúdio de luz');
  await page.keyboard.press('Escape');
  await expect(cheia).toBeHidden();
  await expect(demo).toHaveAttribute('data-tela', '9'); // a página continua na tela em que a demonstração parou
});
test('modo demonstração: as setas do teclado trocam de tela', async ({ page }) => {
  await page.goto('/p/crm-os');
  const demo = page.locator('.modo-demo');
  await demo.getByRole('tab').first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(demo).toHaveAttribute('data-tela', '2');
  await page.keyboard.press('ArrowLeft');
  await expect(demo).toHaveAttribute('data-tela', '1');
});
test('CRM OS não menciona IA', async ({ page }) => {
  await page.goto('/p/crm-os');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('main')).not.toContainText(/\bIA\b/);
});
test('o método é um ciclo desenhado, sem a palavra "motor"', async ({ page }) => {
  await page.goto('/p/metodo');
  const ciclo = page.locator('#etapas .ciclo');
  await expect(ciclo.locator('.ciclo-no')).toHaveCount(6);
  await expect(ciclo.locator('.ciclo-no[data-quem="pessoa"]')).toHaveCount(3);
  await expect(ciclo.locator('.ciclo-seta')).toHaveCount(6);
  await expect(ciclo.getByRole('img')).toHaveAccessibleName(/o ciclo recomeça/);
  await expect(page.locator('main')).toContainText('Seu produto');
  await expect(page.locator('main')).not.toContainText(/motor/i);
  // palavras que se veem (a lista para leitor de tela repete o desenho e não conta): eram mais de 300
  expect(await page.locator('main').evaluate(el => { const c = el.cloneNode(true) as HTMLElement; c.querySelectorAll('.so-leitor').forEach(e => e.remove()); document.body.append(c); const n = c.innerText.split(/\s+/).length; c.remove(); return n; })).toBeLessThan(150);
});
test('o ciclo se anima: um ponto dá a volta; sem movimento, não', async ({ page }) => {
  await page.goto('/p/metodo');
  await page.locator('#etapas .ciclo').scrollIntoViewIfNeeded();
  await expect(page.locator('#etapas .ciclo-ponto')).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.locator('#etapas .ciclo-no').first()).toBeVisible();
  await expect(page.locator('#etapas .ciclo-ponto')).toHaveCount(0);
});
test('o fim do método leva direto ao WhatsApp', async ({ page }) => {
  await page.goto('/p/metodo');
  await expect(page.locator('#chamada').getByRole('link', { name: 'Falar pelo WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+/);
});
test('o CRM OS mostra o que está a caminho', async ({ page }) => {
  await page.goto('/p/crm-os');
  const lista = page.getByRole('list', { name: 'A caminho' });
  for (const item of ['Callbox integrado', 'Marketing e tráfego pago', 'WhatsApp direto']) await expect(lista).toContainText(item);
});
test('"como é começar" diz que não precisa de tudo de uma vez', async ({ page }) => {
  await page.goto('/p/crm-os');
  await expect(page.locator('#implantacao .degrau')).toHaveCount(3);
  await expect(page.locator('#implantacao')).toContainText('Você não precisa de tudo de uma vez.');
  await expect(page.locator('#implantacao')).toContainText('com você em cada passo');
});
test('da home para um produto e de volta pelo cabeçalho', async ({ page }) => {
  await page.goto('/p/home');
  await page.getByRole('link', { name: 'Ver o Church Manager em modo demonstração' }).click();
  await expect(page).toHaveURL(/church-manager/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Da inscrição ao culto');
  await expect(page.locator('#demonstracao')).toBeInViewport(); // o link da home leva direto ao modo demonstração
  await page.getByRole('link', { name: 'KusterTech' }).click();
  await expect(page).toHaveURL(/\/p\/home/);
});
test('Privacidade diz quais dados o mapa coleta', async ({ page }) => {
  await page.goto('/p/privacidade');
  for (const t of ['nome', 'WhatsApp ou e-mail', 'respostas do mapa']) await expect(page.locator('main')).toContainText(t);
});

test('trocar de produto pelo cabeçalho recomeça a demonstração', async ({ page, isMobile }) => {
  test.skip(isMobile, 'o cabeçalho do celular não lista os produtos');
  await page.goto('/p/crm-os');
  await page.getByRole('button', { name: 'Próxima tela' }).click();
  await page.getByRole('button', { name: 'Próxima tela' }).click();
  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Church Manager' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Da inscrição ao culto');
  await expect(page.locator('.modo-demo')).toHaveAttribute('data-tela', '1');
  await expect(page.locator('.modo-demo').getByRole('tab')).toHaveCount(9);
});
test('a transição nativa troca a página dentro do retorno de startViewTransition', async ({ page }) => {
  await page.addInitScript(() => {
    const d = document as unknown as { startViewTransition?: (f: () => void) => unknown };
    const original = d.startViewTransition?.bind(document);
    if (!original) return;
    d.startViewTransition = (f: () => void) => original(() => { f(); (window as unknown as { __trocou: boolean }).__trocou = document.querySelector('h1')?.textContent === 'Um ciclo que não para.'; });
  });
  await page.goto('/p/home');
  test.skip(!(await page.evaluate(() => 'startViewTransition' in document)), 'navegador sem a API');
  await page.getByRole('link', { name: 'Ver o método' }).click();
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
