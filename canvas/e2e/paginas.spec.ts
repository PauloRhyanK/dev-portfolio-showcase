import { expect, test } from '@playwright/test';

for (const [rota, promessa, telas] of [
  ['/p/crm-os', 'Clareza para cada decisão', 8],
  ['/p/church-manager', 'Da inscrição ao culto', 9],
] as const) test(`${rota}: sete blocos, promessa e modo demonstração com telas reais`, async ({ page }) => {
  await page.goto(rota);
  await expect(page.locator('main section')).toHaveCount(7);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(promessa);
  const demo = page.locator('.modo-demo');
  await expect(demo.getByRole('tab')).toHaveCount(telas);
  await expect(demo.getByRole('button', { name: 'Tela anterior' })).toBeDisabled();
  for (let i = 1; i < telas; i++) {
    await demo.getByRole('button', { name: 'Próxima tela' }).click();
    await expect(demo.getByText(`Tela ${i + 1} de ${telas}`)).toBeVisible();
    await expect.poll(() => demo.locator('.demo-tela img').evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  await expect(demo.getByRole('button', { name: 'Próxima tela' })).toBeDisabled();
});
test('modo demonstração: escolher uma tela na lista, ampliar e fechar', async ({ page }) => {
  await page.goto('/p/church-manager');
  const demo = page.locator('.modo-demo');
  await demo.getByRole('tab', { name: /Ponte: culto ao vivo/ }).click();
  await expect(demo.getByRole('tabpanel')).toContainText('O painel de quem opera o culto');
  await demo.getByRole('button', { name: /Ampliar a tela Ponte: culto ao vivo/ }).click();
  await expect(page.locator('dialog.demo-ampliada')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog.demo-ampliada')).toBeHidden();
});
test('modo demonstração: as setas do teclado trocam de tela', async ({ page }) => {
  await page.goto('/p/crm-os');
  const demo = page.locator('.modo-demo');
  await demo.getByRole('tab', { name: /Hoje/ }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(demo.getByText('Tela 2 de 8')).toBeVisible();
  await page.keyboard.press('ArrowUp');
  await expect(demo.getByText('Tela 1 de 8')).toBeVisible();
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
  await expect(page.getByText('Tela 1 de 9')).toBeVisible();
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
