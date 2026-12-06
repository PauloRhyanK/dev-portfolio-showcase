# Fase 1 — Site em Astro: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Levar as sete páginas do protótipo de `canvas/` para um site Astro em `site/`, em HTML estático com ilhas React, com busca e limites de qualidade verificados.

**Architecture:** `site/` é um projeto Astro novo. Os módulos já testados do protótipo (conteúdo, fio, mapa, fluxos, demonstração, estilos, capturas) são movidos para `site/src`, e o `canvas/` passa a importá-los de lá. Cada página vira um arquivo `.astro` com o texto no HTML; só o que precisa de estado ou de animação com JavaScript vira ilha React. O movimento geral roda num script do layout, ligado a cada troca de página.

**Tech Stack:** Astro 5, `@astrojs/react`, `@astrojs/sitemap`, React 18, TypeScript, GSAP, Lenis, Vitest, Playwright, `@axe-core/playwright`, `@lhci/cli`, pnpm.

**Spec:** `docs/superpowers/specs/2026-12-06-kustertech-site-design.md` (revisão 2). O protótipo em `canvas/` é a referência visual e de comportamento: onde este plano não detalha um texto, um espaçamento ou uma animação, copie do protótipo.

## Global Constraints

- O site novo vive em `site/`. Não alterar `src/`, `public/`, `index.html` nem o `package.json` da raiz (o site antigo continua no ar).
- Trabalhar no branch `fase-1-site`, criado a partir de `fase-0-canvas`. Um commit por tarefa, sem push.
- Regras de conteúdo da seção 3 da spec, sem exceção: nada inventado, nenhuma menção a quem usa os produtos, toda tela real com o aviso "dados demonstrativos", nenhum "motor", nenhum "extraordinário", "soluções" ou "inovador".
- Textos, funções e telas dos produtos vêm só de `lib/conteudo/produtos.ts`. Nenhum texto de produto escrito dentro de página ou componente.
- Rotas finais, sem prefixo: `/`, `/agroflow`, `/crm-os`, `/church-manager`, `/metodo`, `/mapa`, `/privacidade`.
- O título e o texto da primeira tela de cada página existem no HTML gerado e são visíveis com JavaScript desligado.
- Nada fica escondido à espera de script: o estado inicial de `[data-reveal]` é visível; quem esconde para animar é o script de movimento.
- Com `prefers-reduced-motion: reduce`: sem abertura, sem Lenis, sem pontos percorrendo fluxos, tudo no estado final.
- Limites, medidos em celular: LCP até 2,0 s, CLS até 0,05, tempo de bloqueio total até 200 ms. Nenhuma página rola na horizontal a 390 px. Contraste AA.
- Paleta e fontes da seção 4 da spec, pelas variáveis de `estilo/tokens.css`. Fontes hospedadas no próprio site.
- Interface e código de domínio em português.

## Review Focus

1. JavaScript desligado ou que falha ao carregar: toda página mostra título, textos, telas e links; a abertura não cobre a página (teste na Task 2).
2. Navegar entre páginas pelo menu várias vezes: o movimento é religado e desligado a cada troca, sem duplicar scroll suave nem deixar bloco invisível (teste na Task 2).
3. Chegar por link direto com âncora (`/crm-os#demonstracao`) e com parâmetros (`/mapa?tipo=crm`): a página abre no trecho certo e o mapa vem preenchido (testes nas Tasks 4 e 6).
4. Imagem de tela que não carrega: a galeria mantém o tamanho, o nome da tela e o aviso; a navegação continua funcionando (teste na Task 4).
5. Celular estreito (360 px) e tela muito larga (1920 px): nada cortado, nada rolando na horizontal, títulos sem estourar (teste na Task 8).

---

### Task 1: Projeto `site/` e mudança dos módulos compartilhados

**Files:**
- Create: `site/package.json`, `site/astro.config.mjs`, `site/tsconfig.json`, `site/vitest.config.ts`, `site/src/preparo-testes.ts`
- Move: `canvas/src/lib` → `site/src/lib`; `canvas/src/site` → `site/src/componentes`; `canvas/src/demos` → `site/src/demos`; `canvas/src/estilo` → `site/src/estilo`; `canvas/src/paginas/mapa.css` → `site/src/componentes/mapa.css`; `canvas/public/telas` → `site/src/assets/telas`
- Modify: `canvas/vite.config.ts`, `canvas/tsconfig.json` e os `import` de `canvas/src` (apelido `@site`)
- Test: os testes unitários movidos junto com os módulos

**Interfaces:**
- Produces: apelido `@site/*` → `site/src/*`, válido em `canvas/` e em `site/`. Scripts em `site/package.json`: `dev` (porta 4331), `build`, `preview` (porta 4331), `test`, `e2e`, `medir`. `astro.config.mjs` com `site: 'https://kustertech.com'`, integrações `react()` e `sitemap()`.

- [ ] **Step 1: Criar o branch e o projeto**

```bash
git switch -c fase-1-site
mkdir site && cd site
pnpm init
pnpm add astro @astrojs/react @astrojs/sitemap react@18 react-dom@18 gsap lenis @fontsource-variable/bricolage-grotesque @fontsource-variable/instrument-sans @fontsource-variable/newsreader @fontsource/ibm-plex-mono
pnpm add -D typescript @types/react@18 @types/react-dom@18 vitest jsdom @testing-library/react @testing-library/jest-dom @playwright/test @axe-core/playwright @lhci/cli
```

- [ ] **Step 2: Mover os módulos com `git mv`** (lista em Files) e trocar em `canvas/src` todo `import` relativo que apontava para eles por `@site/...`.

- [ ] **Step 3: Rodar os testes unitários nos dois projetos**

Run: `pnpm --dir site test && pnpm --dir canvas test`
Expected: os testes movidos passam em `site/` (os 9 arquivos de `lib`, `componentes` e `demos`); em `canvas/` restam e passam `rotas.test.tsx` e `quadro/pranchas.test.ts`.

- [ ] **Step 4: Conferir que o protótipo continua de pé**

Run: `pnpm --dir canvas build && pnpm --dir canvas e2e`
Expected: PASS, com as telas servidas de `site/src/assets/telas` (ajustar `publicDir` ou um apelido no `vite.config.ts` do canvas).

- [ ] **Step 5: Commit** — `git add -A site canvas && git commit -m "chore(site): projeto Astro e módulos compartilhados movidos do canvas"`

---

### Task 2: Layout, topo, rodapé e movimento

**Files:**
- Create: `site/src/layouts/Base.astro`, `site/src/componentes/Topo.astro`, `site/src/componentes/Rodape.astro`, `site/src/scripts/movimento.ts`, `site/src/scripts/abertura.ts`, `site/src/pages/index.astro` (provisório, só com um `h1`), `site/playwright.config.ts`
- Modify: `site/src/componentes/movimento.ts` (vira `site/src/scripts/movimento.ts`, sem dependência de React)
- Test: `site/e2e/layout.spec.ts`

**Interfaces:**
- Consumes: `PRODUTOS` (lib/conteudo/produtos), `LINK_WHATSAPP`, `LINK_AGENDA` (lib/conteudo/contato), `ligarMovimento(raiz, atraso)`.
- Produces: `<Base titulo descricao imagem? escuro? produto? abertura?>` com `<slot />`. `escuro` deixa o topo em Midnight; `produto` (um `IdProduto`) define `--cor`, `--cor-texto` e `--cor-degrau` na raiz; `abertura` liga a abertura da home. O script de movimento liga em `astro:page-load` e desliga em `astro:before-swap`.

- [ ] **Step 1: Escrever os testes que falham**

```ts
// e2e/layout.spec.ts
test('sem JavaScript: título visível, topo e rodapé com links, nada coberto', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('.abertura-cortina')).toHaveCount(0);
  for (const nome of ['AgroFlow', 'CRM OS', 'Church Manager', 'Método']) await expect(page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: nome })).toHaveAttribute('href', /^\/[a-z-]+$/);
  await expect(page.getByRole('link', { name: 'KusterTech' })).toHaveAttribute('href', '/');
  for (const el of await page.locator('[data-reveal]').all()) await expect(el).not.toHaveCSS('opacity', '0');
});
test('o topo e o rodapé não têm logotipo, só o nome com Tech em azul', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('header svg, header img')).toHaveCount(0);
  await expect(page.locator('.dir-marca b')).toHaveCSS('color', 'rgb(45, 107, 228)');
});
test('trocar de página três vezes não duplica o scroll suave nem deixa bloco invisível', async ({ page }) => {
  await page.goto('/');
  for (const destino of ['Método', 'KusterTech', 'Método']) { await page.getByRole('link', { name: destino }).first().click(); await page.waitForLoadState('networkidle'); }
  expect(await page.evaluate(() => document.querySelectorAll('html.lenis').length)).toBeLessThanOrEqual(1);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect.poll(async () => page.locator('[data-reveal]').evaluateAll(els => els.filter(e => getComputedStyle(e).opacity === '0').length)).toBe(0);
});
test('movimento reduzido: sem abertura e sem scroll suave', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.abertura-cortina')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.classList.contains('lenis'))).toBe(false);
});
```

`playwright.config.ts`: `webServer` com `pnpm build && pnpm preview`, `baseURL` `http://localhost:4331`, `workers: 4`, projetos `computador` (1440×900) e `celular` (390×844, `isMobile`, `hasTouch`).

- [ ] **Step 2: Rodar e ver falhar** — `pnpm --dir site e2e layout` → FAIL.

- [ ] **Step 3: Implementar**

`Base.astro`: `<html lang="pt-BR">`, metadados a partir das props (título, descrição, canônico, `og:title`, `og:description`, `og:image`, `twitter:card`), `ClientRouter` do Astro, importação de `tokens.css`, `base.css` e `site.css`, `<Topo escuro />`, `<slot />`, `<Rodape />`. `Topo.astro` e `Rodape.astro`: o mesmo HTML de `Pagina.tsx` do protótipo, com `<a href>` no lugar de `Link` e as rotas sem `/p`. `scripts/abertura.ts`: cria a cortina por script na primeira visita da sessão, só quando a página pede (`data-abertura` no `body`), e a remove ao fim. `scripts/movimento.ts`: o `ligarMovimento` do protótipo, chamado em `astro:page-load` e desfeito em `astro:before-swap`; o atraso inicial vem da abertura.

- [ ] **Step 4: Rodar e ver passar** — `pnpm --dir site e2e layout` → PASS nos dois projetos.

- [ ] **Step 5: Commit** — `git commit -am "feat(site): layout, topo, rodapé e movimento por página"`

---

### Task 3: Home

**Files:**
- Create: `site/src/pages/index.astro` (substitui o provisório), `site/src/componentes/Print.astro`, `site/src/componentes/Acompanhamento.astro`, `site/src/componentes/FioDaTese.tsx`, `site/src/lib/conteudo/telas.ts`
- Test: `site/e2e/home.spec.ts`, `site/src/lib/conteudo/telas.test.ts`

**Interfaces:**
- Consumes: `PRODUTOS`, `Tela` (produtos.ts); `FioEscalado`, `FIO_COLAGEM`; `Fio`, `usarProgressoDe`; `Ciclo`.
- Produces: `imagemDaTela(tela: Tela): Promise<{ src: string; srcset: string; largura: number; altura: number }>` em `telas.ts`, que resolve a captura em `src/assets/telas` com `getImage` do Astro (WebP, larguras 640, 1080 e 1600). `<Print tela produto prioridade? paralaxe? />` em Astro, com o aviso "dados demonstrativos". `<FioDaTese client:visible />`.

- [ ] **Step 1: Escrever os testes que falham**

Portar `canvas/e2e/home.spec.ts` para `site/e2e/home.spec.ts` trocando `/p/home` por `/` e mantendo todas as asserções. Acrescentar:

```ts
test('sem JavaScript: os oito trechos, as três telas e a listagem estão no HTML', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto('/');
  await expect(page.locator('main section')).toHaveCount(8);
  await expect(page.locator('#emaranhado .colagem img')).toHaveCount(3);
  await expect(page.locator('.lista-produtos li')).toHaveCount(3);
  await expect(page.locator('#como-nasce svg').first()).toBeVisible(); // o ciclo já vem desenhado do servidor
});
test('a tela do topo é a imagem prioritária e vem em WebP com tamanhos', async ({ page }) => {
  await page.goto('/');
  const img = page.locator('#emaranhado .colagem img').first();
  await expect(img).toHaveAttribute('loading', 'eager');
  await expect(img).toHaveAttribute('srcset', /\.webp \d+w/);
  await expect(img).toHaveAttribute('width', /\d+/);
});
```

```ts
// telas.test.ts
test('toda tela com captura tem o arquivo em src/assets/telas', () => {
  for (const p of Object.values(PRODUTOS)) for (const t of p.telas.filter(t => t.src)) expect(existsSync(caminhoDoArquivo(t)), t.src).toBe(true);
});
```

- [ ] **Step 2: Rodar e ver falhar** — `pnpm --dir site test telas && pnpm --dir site e2e home` → FAIL.

- [ ] **Step 3: Implementar**

`index.astro`: os oito `<section>` de `canvas/src/paginas/Home.tsx`, com os mesmos ids, classes e textos, em HTML. Ilhas: `<FioEscalado client:visible>` na colagem, `<FioDaTese client:visible>` na tese, `<Ciclo client:visible>` no método. As demais peças são Astro. `<Base abertura titulo="KusterTech — O complexo, naturalmente simples" descricao="Produtos digitais que organizam operações inteiras: AgroFlow, CRM OS e Church Manager.">`. Os links de produto apontam para `/{id}` e `/{id}#demonstracao`.

- [ ] **Step 4: Rodar e ver passar** — `pnpm --dir site test && pnpm --dir site e2e home layout` → PASS.

- [ ] **Step 5: Commit** — `git commit -am "feat(site): home em HTML estático com ilhas"`

---

### Task 4: Páginas de produto e modo demonstração

**Files:**
- Create: `site/src/pages/[produto].astro`
- Modify: `site/src/componentes/ModoDemo.tsx` (recebe as imagens prontas por prop)
- Test: `site/e2e/produto.spec.ts`

**Interfaces:**
- Consumes: `PRODUTOS`, `imagemDaTela` (Task 3), `ANTES_E_DEPOIS`, `Fluxo`, `Acompanhamento.astro`, `Print.astro`.
- Produces: `<ModoDemo client:visible produto={Produto} imagens={Record<string, { src: string; srcset: string }>} />`, onde a chave é o `id` da tela. `getStaticPaths` devolve os três ids.

- [ ] **Step 1: Escrever os testes que falham**

Portar para `site/e2e/produto.spec.ts` os testes de `canvas/e2e/agroflow.spec.ts` e os de `canvas/e2e/paginas.spec.ts` que tratam de produto e de demonstração, com as rotas sem `/p`. Acrescentar:

```ts
test('link direto com âncora abre no modo demonstração', async ({ page }) => {
  await page.goto('/crm-os#demonstracao');
  await expect(page.locator('#demonstracao')).toBeInViewport();
});
test('sem JavaScript: abertura, antes e depois, primeira tela e funções aparecem', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto('/church-manager');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Da inscrição ao culto');
  await expect(page.locator('#no svg').first()).toBeVisible();
  await expect(page.locator('#demonstracao img').first()).toBeVisible();
  await expect(page.getByRole('list', { name: 'Funções prontas' }).getByRole('listitem')).toHaveCount(9);
});
test('imagem que não carrega não desmonta a galeria', async ({ page }) => {
  await page.route(/telas.*funil/, rota => rota.abort());
  await page.goto('/crm-os');
  const demo = page.locator('.modo-demo');
  await expect(demo.locator('.demo-legenda strong').first()).toHaveText('Funil');
  await expect(demo.locator('.aviso-demo').first()).toBeVisible();
  expect((await demo.locator('.demo-quadro').first().boundingBox())!.height).toBeGreaterThan(120);
  await demo.getByRole('button', { name: 'Próxima tela' }).first().click();
  await expect(demo).toHaveAttribute('data-tela', '2');
});
test('rota de produto que não existe devolve a página 404', async ({ page }) => {
  const resposta = await page.goto('/produto-que-nao-existe');
  expect(resposta!.status()).toBe(404);
});
```

- [ ] **Step 2: Rodar e ver falhar** — `pnpm --dir site e2e produto` → FAIL.

- [ ] **Step 3: Implementar**

`[produto].astro`: os seis `<section>` de `canvas/src/paginas/Produto.tsx`. `<Base escuro produto={id}>`, com título `"{nome} — {promessa}"` e descrição `"{paraQuem} {descricao}"`. A primeira tela do modo demonstração é renderizada no servidor, dentro da ilha. `.demo-quadro` ganha `aspect-ratio` da tela atual para manter o tamanho quando a imagem falha.

- [ ] **Step 4: Rodar e ver passar** — `pnpm --dir site e2e produto` → PASS.

- [ ] **Step 5: Commit** — `git commit -am "feat(site): páginas de produto com modo demonstração"`

---

### Task 5: Método, Privacidade e 404

**Files:**
- Create: `site/src/pages/metodo.astro`, `site/src/pages/privacidade.astro`, `site/src/pages/404.astro`
- Test: `site/e2e/paginas.spec.ts`

**Interfaces:**
- Consumes: `Base`, `Ciclo`, `Acompanhamento.astro`, `LINK_WHATSAPP`.

- [ ] **Step 1: Escrever os testes que falham**

Portar de `canvas/e2e/paginas.spec.ts` os testes do método (ciclo, ponto animado, WhatsApp no fim) e da privacidade, com as rotas sem `/p`. Acrescentar:

```ts
test('a página 404 leva de volta à home e aos produtos', async ({ page }) => {
  await page.goto('/nao-existe');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('main').getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/');
});
test('sem JavaScript: o ciclo do método aparece desenhado, com os seis passos', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto('/metodo');
  await expect(page.locator('#etapas .ciclo-no')).toHaveCount(6);
});
```

- [ ] **Step 2: Rodar e ver falhar** — `pnpm --dir site e2e paginas` → FAIL.

- [ ] **Step 3: Implementar** as três páginas a partir de `Metodo.tsx` e `Privacidade.tsx` do protótipo. Para o ciclo aparecer sem JavaScript, o estado inicial de `.ciclo` e de `.fluxo` no CSS é visível; quem esconde para animar a entrada é o componente depois de hidratado (trocar `data-visto="false"` por uma classe que só o script põe).

- [ ] **Step 4: Rodar e ver passar** — `pnpm --dir site e2e paginas produto home` → PASS.

- [ ] **Step 5: Commit** — `git commit -am "feat(site): método, privacidade e 404"`

---

### Task 6: Mapa da operação

**Files:**
- Create: `site/src/pages/mapa.astro`, `site/src/componentes/MapaDaOperacao.tsx`
- Test: `site/e2e/mapa.spec.ts`

**Interfaces:**
- Consumes: `avaliar`, `mensagemWhatsApp`, `NOS`, `ler`, `gravar`, `NoVisual`, `linkWhatsAppCom`.
- Produces: `<MapaDaOperacao client:load />`: o formulário, o desenho do nó, o resultado e o envio do protótipo, sem o topo e sem `react-router` (links em `<a>`).

- [ ] **Step 1: Escrever os testes que falham**

Portar `canvas/e2e/mapa.spec.ts` inteiro para `site/e2e/mapa.spec.ts`, com `/mapa` no lugar de `/p/mapa`. Acrescentar:

```ts
test('sem JavaScript: a página explica o mapa e oferece o WhatsApp', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto('/mapa');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mapa da operação');
  await expect(page.getByRole('link', { name: 'Falar pelo WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+/);
  await expect(page.getByRole('radio').first()).toBeVisible(); // o primeiro passo já vem no HTML
});
test('chegar da página de produto preenche o tipo e tira o parâmetro da URL', async ({ page }) => {
  await page.goto('/crm-os');
  await page.locator('#conversa').getByRole('link', { name: 'Montar o mapa da minha operação' }).click();
  await expect(page.getByRole('radio', { name: 'um time comercial' })).toBeChecked();
  await expect(page).toHaveURL(/\/mapa$/);
});
```

- [ ] **Step 2: Rodar e ver falhar** — `pnpm --dir site e2e mapa` → FAIL.

- [ ] **Step 3: Implementar.** O título, o texto de apoio e os atalhos de contato ficam em `mapa.astro`; a ilha recebe o resto. O envio continua mostrando a mensagem pronta e o link do WhatsApp; o registro no servidor é da fase 2 e fica atrás de uma função `registrar(resultado, contato): Promise<boolean>` que hoje devolve `true` (ou `false` com `?envio=falha`).

- [ ] **Step 4: Rodar e ver passar** — `pnpm --dir site e2e mapa` → PASS.

- [ ] **Step 5: Commit** — `git commit -am "feat(site): mapa da operação"`

---

### Task 7: Busca e compartilhamento

**Files:**
- Create: `site/public/robots.txt`, `site/src/lib/conteudo/seo.ts`
- Modify: `site/src/layouts/Base.astro`, as páginas (passam título, descrição e imagem)
- Test: `site/e2e/seo.spec.ts`, `site/src/lib/conteudo/seo.test.ts`

**Interfaces:**
- Produces: `META: Record<'home' | IdProduto | 'metodo' | 'mapa' | 'privacidade', { titulo: string; descricao: string }>` e `dadosEstruturados(pagina): object` (Organization na home; SoftwareApplication em cada produto, com `name`, `description` e `applicationCategory: 'BusinessApplication'`, sem preço e sem avaliação).

- [ ] **Step 1: Escrever os testes que falham**

```ts
// seo.test.ts
test('cada página tem título e descrição próprios, nos tamanhos de busca', () => {
  const todos = Object.values(META);
  expect(new Set(todos.map(m => m.titulo)).size).toBe(todos.length);
  for (const m of todos) { expect(m.titulo.length).toBeLessThanOrEqual(60); expect(m.descricao.length).toBeGreaterThanOrEqual(70); expect(m.descricao.length).toBeLessThanOrEqual(160); }
});
test('os dados estruturados não inventam preço, nota nem cliente', () => {
  const texto = JSON.stringify(['home', 'agroflow', 'crm-os', 'church-manager'].map(p => dadosEstruturados(p as never)));
  expect(texto).not.toMatch(/price|rating|review|offers/i);
});
```

```ts
// e2e/seo.spec.ts
const ROTAS = ['/', '/agroflow', '/crm-os', '/church-manager', '/metodo', '/mapa', '/privacidade'];
test('toda página tem título, descrição, canônico e imagem de compartilhamento que existe', async ({ page, request }) => {
  for (const rota of ROTAS) {
    await page.goto(rota);
    await expect(page).toHaveTitle(/.{10,60}/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{70,160}/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://kustertech.com${rota === '/' ? '/' : rota}`);
    const imagem = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect((await request.get(new URL(imagem!).pathname)).status()).toBe(200);
  }
});
test('o mapa do site lista as sete páginas e o robots aponta para ele', async ({ request }) => {
  const mapa = await (await request.get('/sitemap-0.xml')).text();
  for (const rota of ROTAS) expect(mapa).toContain(`<loc>https://kustertech.com${rota}`);
  expect(mapa.match(/<loc>/g)).toHaveLength(ROTAS.length); // nada além das sete páginas
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://kustertech.com/sitemap-index.xml');
});
test('cada página tem um só h1 e os títulos não pulam nível', async ({ page }) => {
  for (const rota of ROTAS) {
    await page.goto(rota);
    await expect(page.locator('h1')).toHaveCount(1);
    const niveis = await page.locator('main h1, main h2, main h3').evaluateAll(els => els.map(e => Number(e.tagName[1])));
    for (let i = 1; i < niveis.length; i++) expect(niveis[i] - niveis[i - 1]).toBeLessThanOrEqual(1);
  }
});
```

- [ ] **Step 2: Rodar e ver falhar** — `pnpm --dir site test seo && pnpm --dir site e2e seo` → FAIL.

- [ ] **Step 3: Implementar.** A imagem de compartilhamento da home é a tela de pedidos do AgroFlow; a de cada produto é a tela de capa dele; as demais usam a da home. Todas em 1200 × 630, geradas com `getImage`.

- [ ] **Step 4: Rodar e ver passar** — `pnpm --dir site test && pnpm --dir site e2e seo` → PASS.

- [ ] **Step 5: Commit** — `git commit -am "feat(site): metadados, mapa do site e dados estruturados"`

---

### Task 8: Limites de qualidade

**Files:**
- Create: `site/e2e/transversal.spec.ts`, `site/lighthouserc.json`
- Modify: o que falhar

- [ ] **Step 1: Escrever os testes**

Portar `canvas/e2e/transversal.spec.ts` (rolagem horizontal, acessibilidade AA, título visível, palavras proibidas) para as sete rotas e para `/mapa?estado=resultado-produto`, `/mapa?estado=resultado-porta` e `/mapa?estado=envio-falhou`. Acrescentar:

```ts
for (const largura of [360, 1920]) for (const rota of ROTAS) test(`${rota} a ${largura}px: nada cortado nem rolando de lado`, async ({ browser }) => {
  const page = await (await browser.newContext({ viewport: { width: largura, height: 900 }, reducedMotion: 'reduce' })).newPage();
  await page.goto(rota);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  const h1 = (await page.getByRole('heading', { level: 1 }).boundingBox())!;
  expect(h1.x).toBeGreaterThanOrEqual(0); expect(h1.x + h1.width).toBeLessThanOrEqual(largura);
});
test('nenhuma página fala em "motor", cita cliente ou diz que o produto roda em empresas', async ({ page }) => {
  for (const rota of ROTAS) { await page.goto(rota); await expect(page.locator('body')).not.toContainText(/\bmotor\b|\bCAIS\b|L&T|Paraíso|em operação|empresas reais/i); }
});
test('toda imagem de tela tem o aviso de dados demonstrativos por perto', async ({ page }) => {
  for (const rota of ['/', '/agroflow', '/crm-os', '/church-manager']) {
    await page.goto(rota);
    // cada tela grande (fora das miniaturas) vive num bloco que mostra o aviso
    const semAviso = await page.locator('figure.print img, .demo-quadro img').evaluateAll(imgs => imgs.filter(i => !i.closest('figure.print, .modo-demo')!.querySelector('.aviso-demo')).length);
    expect(semAviso).toBe(0);
  }
});
```

`lighthouserc.json`: coleta de `/`, `/crm-os` e `/mapa` no site construído, emulação de celular, 3 execuções; asserções `largest-contentful-paint ≤ 2000`, `cumulative-layout-shift ≤ 0.05`, `total-blocking-time ≤ 200`, categoria `accessibility ≥ 0.95`, `seo ≥ 0.95`. O script `medir` roda `lhci autorun`.

- [ ] **Step 2: Rodar e anotar as falhas** — `pnpm --dir site e2e transversal && pnpm --dir site medir`.

- [ ] **Step 3: Corrigir** cada falha na página ou no componente e rodar de novo até PASS. Causas prováveis e a correção esperada: imagem do topo pesada (reduzir a maior largura do `srcset` do celular), fonte bloqueando (pré-carregar só a do título), script de movimento no caminho crítico (carregar depois do `load`).

- [ ] **Step 4: Rodar tudo** — `pnpm --dir site test && pnpm --dir site e2e && pnpm --dir site medir` → PASS.

- [ ] **Step 5: Commit** — `git commit -am "test(site): limites de qualidade em todas as páginas"`

---

### Task 9: O quadro passa a mostrar o site

**Files:**
- Modify: `canvas/src/quadro/pranchas.ts`, `canvas/src/quadro/Prancha.tsx`, `canvas/src/rotas.tsx`, `canvas/e2e/*`, `canvas/README.md`, `canvas/scripts/capturas/README.md`
- Delete: `site/src/componentes/Print.tsx`, `site/src/componentes/Acompanhamento.tsx` (só o protótipo as usava; o site tem as versões em Astro), `canvas/src/paginas/Home.tsx`, `Produto.tsx`, `Metodo.tsx`, `Privacidade.tsx`, `Mapa.tsx`, `Marcador.tsx`, `canvas/src/componentes/Transicoes.tsx`, `site/src/componentes/Pagina.tsx` (substituído pelo layout), `canvas/e2e/home.spec.ts`, `agroflow.spec.ts`, `mapa.spec.ts`, `paginas.spec.ts`, `transversal.spec.ts`, `fumaca.spec.ts`
- Create: `site/README.md`
- Test: `canvas/src/quadro/pranchas.test.ts`, `canvas/e2e/quadro.spec.ts`

**Interfaces:**
- Produces: `BASE_DO_SITE = import.meta.env.VITE_SITE_URL ?? 'http://localhost:4331'` em `pranchas.ts`; o `src` de cada prancha é `BASE_DO_SITE` mais a rota do site.

- [ ] **Step 1: Atualizar os testes para falhar**

Em `pranchas.test.ts`: as pranchas de página apontam para `/`, `/agroflow`, `/crm-os`, `/church-manager`, `/metodo`, `/mapa`, `/privacidade` (não mais `/p/...`); o storyboard aponta para `/?progresso=k#primeiro-fio`; os estados do mapa para `/mapa?estado=...`. Em `quadro.spec.ts`: "abrir uma prancha" espera a nova aba em `http://localhost:4331/`.

- [ ] **Step 2: Rodar e ver falhar** — `pnpm --dir canvas test pranchas` → FAIL.

- [ ] **Step 3: Implementar** e apagar do canvas as páginas e os testes duplicados. O canvas fica com o quadro e a prancha de sistema visual. O `webServer` do Playwright do canvas sobe também o `preview` do site. `site/README.md`: como rodar, onde fica cada coisa, as regras de conteúdo da seção 3 da spec e os comandos `test`, `e2e` e `medir`.

- [ ] **Step 4: Rodar tudo** — `pnpm --dir site test && pnpm --dir site e2e && pnpm --dir canvas test && pnpm --dir canvas e2e` → PASS.

- [ ] **Step 5: Commit** — `git commit -am "chore(canvas): o quadro passa a mostrar as páginas do site"`

---

## Encerramento da fase

Depois da Task 9, mostrar ao Paulo o site construído (`pnpm --dir site preview`) e os números de `pnpm --dir site medir`. Ficam para a fase 2 o registro do mapa no servidor e a medição; para a fase 3, hospedagem, domínio e a troca do site antigo.
