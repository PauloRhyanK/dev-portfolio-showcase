# Fase 0 — Canvas e protótipo: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Entregar um canvas navegável do novo site (mapa, páginas, seções, estados, storyboards, fluxos, computador e celular) com protótipos que funcionam do fio, da demonstração do AgroFlow e do mapa da operação.

**Architecture:** Um app isolado em `canvas/`, que não toca o site atual. As rotas `/p/*` são os protótipos das páginas; a rota `/` é um quadro com zoom e arrasto cujas pranchas são iframes dessas rotas em largura de computador e de celular. A geometria do fio, as regras do mapa e o conteúdo ficam em módulos puros em `canvas/src/lib`, escritos para serem movidos para o projeto Astro na fase 1.

**Tech Stack:** Vite, React 18, TypeScript, react-router-dom, GSAP + ScrollTrigger, Lenis, react-zoom-pan-pinch, Vitest + Testing Library, Playwright + @axe-core/playwright, pnpm.

**Spec:** `docs/superpowers/specs/2026-12-06-kustertech-site-design.md`

## Global Constraints

- Tudo vive em `canvas/`. Não alterar `src/`, `public/`, `index.html` nem o `package.json` da raiz.
- Trabalhar no branch `fase-0-canvas`. Os commits deste plano estão autorizados quando o Paulo aprovar a execução; nenhum push.
- Só afirmar sobre os produtos o que está na seção 4 da spec. Dados de demonstração levam o rótulo visível "dados de exemplo".
- Clientes anônimos; não citar CAIS, L&T, Igreja Paraíso; não afirmar tamanho de equipe; "IA" só em método, suporte e AgroFlow.
- Palavras proibidas no texto: "extraordinário", "soluções", "inovador".
- Um só tema, claro. Tokens: fundo `#E6ECE9`, tinta `#0F2420`, AgroFlow `#157A54`, CRM OS `#1D5FA6`, Church Manager `#B8791A`. Sem gradientes, sombras decorativas ou roxo.
- Tipografia padrão: títulos Bricolage Grotesque, texto Instrument Sans, via `@fontsource-variable/*` (sem CDN).
- Todo texto das seções está no DOM no primeiro render; o fio nunca esconde conteúdo.
- Com `prefers-reduced-motion: reduce`: fio na forma final do trecho, sem ScrollTrigger com scrub, sem Lenis.
- Lenis só quando `matchMedia('(hover: hover) and (pointer: fine)')` e sem movimento reduzido.
- Nenhuma rota `/p/*` rola na horizontal em 390 px de largura.
- Interface e código de domínio em português (nomes como `avaliar`, `forma`, `Respostas`).

## Review Focus

1. Movimento reduzido: o fio aparece organizado e o conteúdo é o mesmo (teste na Task 4).
2. Celular a 390 px: nenhuma rota `/p/*` tem rolagem horizontal (teste na Task 9).
3. Mapa: trocar o tipo de empresa depois de escolher nós descarta os nós do tipo anterior (teste na Task 6).
4. Mapa: descrição de "outra" vazia, só com espaços ou com mais de 80 caracteres não quebra o resultado nem a mensagem (teste na Task 5).
5. Mapa: `localStorage` bloqueado ou com JSON corrompido faz o mapa começar do zero, sem erro (teste na Task 6).

---

### Task 1: Esqueleto do app `canvas/`

**Files:**
- Create: `canvas/package.json`, `canvas/vite.config.ts`, `canvas/tsconfig.json`, `canvas/index.html`, `canvas/playwright.config.ts`
- Create: `canvas/src/main.tsx`, `canvas/src/rotas.tsx`, `canvas/src/estilo/tokens.css`, `canvas/src/estilo/base.css`
- Create: `canvas/src/paginas/Marcador.tsx`
- Create: `.claude/launch.json`
- Test: `canvas/src/rotas.test.tsx`, `canvas/e2e/fumaca.spec.ts`

**Interfaces:**
- Produces: `ROTAS: { caminho: string; titulo: string }[]` em `rotas.tsx`, com exatamente `/`, `/p/home`, `/p/agroflow`, `/p/crm-os`, `/p/church-manager`, `/p/metodo`, `/p/mapa`, `/p/privacidade`, `/p/sistema-visual`. Variáveis CSS `--fundo`, `--tinta`, `--agro`, `--crm`, `--church`, `--fonte-titulo`, `--fonte-texto`. Scripts `dev` (porta 5180), `build`, `test`, `e2e`.

- [ ] **Step 1: Criar o branch e o projeto**

```bash
git switch -c fase-0-canvas
pnpm create vite canvas --template react-ts
cd canvas && pnpm add react-router-dom gsap lenis react-zoom-pan-pinch @fontsource-variable/bricolage-grotesque @fontsource-variable/instrument-sans @fontsource-variable/archivo @fontsource-variable/schibsted-grotesk
pnpm add -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @playwright/test @axe-core/playwright
pnpm exec playwright install chromium
```

- [ ] **Step 2: Escrever os testes que falham**

```tsx
// src/rotas.test.tsx
test('declara as nove rotas da fase 0', () => {
  expect(ROTAS.map(r => r.caminho)).toEqual(['/', '/p/home', '/p/agroflow', '/p/crm-os', '/p/church-manager', '/p/metodo', '/p/mapa', '/p/privacidade', '/p/sistema-visual']);
});
test.each(ROTAS.filter(r => r.caminho !== '/'))('$caminho renderiza um h1', ({ caminho }) => {
  render(<MemoryRouter initialEntries={[caminho]}><Aplicacao /></MemoryRouter>);
  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
});
```

```ts
// e2e/fumaca.spec.ts
test('home do protótipo abre com o título', async ({ page }) => {
  await page.goto('/p/home');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
```

- [ ] **Step 3: Rodar e ver falhar** — `pnpm test` → FAIL ("ROTAS is not defined").

- [ ] **Step 4: Implementar**

`rotas.tsx` exporta `ROTAS` e `Aplicacao` (as `<Routes>`); cada rota `/p/*` usa `Marcador` (um `<h1>` com o título) até ser substituída nas tasks seguintes. `tokens.css` declara as variáveis com os valores de Global Constraints. `vite.config.ts` usa a porta 5180 e o ambiente `jsdom` do Vitest. `playwright.config.ts`: `webServer` com `pnpm dev`, `baseURL` `http://localhost:5180`, projetos `computador` (1440×900) e `celular` (390×844, `isMobile`). `.claude/launch.json`: configuração `canvas` executando `pnpm --dir canvas dev` na porta 5180.

- [ ] **Step 5: Rodar e ver passar** — `pnpm test && pnpm e2e && pnpm build` → PASS.

- [ ] **Step 6: Commit** — `git add canvas .claude/launch.json && git commit -m "chore(canvas): esqueleto do app da fase 0"`

---

### Task 2: Conteúdo do site e fatos dos produtos

**Files:**
- Create: `canvas/src/lib/conteudo/site.ts`, `canvas/src/lib/conteudo/produtos.ts`
- Test: `canvas/src/lib/conteudo/conteudo.test.ts`

**Interfaces:**
- Produces:

```ts
type IdProduto = 'agroflow' | 'crm-os' | 'church-manager';
interface Secao { id: string; titulo: string; intencao: string; resumo: string }
interface Pagina { id: string; rota: string; titulo: string; funcao: string; secoes: Secao[] }
const PAGINAS: Pagina[];                       // as 7 páginas da seção 5 da spec
interface Produto { id: IdProduto; nome: string; promessa: string; cor: string; forma: 'rota' | 'etapas' | 'roda';
  cliente: string; hoje: string[]; aCaminho: string[]; fatos: string[] }
const PRODUTOS: Record<IdProduto, Produto>;
```

- [ ] **Step 1: Escrever os testes que falham**

```ts
test('a home tem os oito trechos da spec, na ordem', () => {
  const home = PAGINAS.find(p => p.id === 'home')!;
  expect(home.secoes.map(s => s.id)).toEqual(['emaranhado', 'nos', 'primeiro-fio', 'tres-provas', 'em-operacao', 'como-nasce', 'depois-da-entrega', 'seu-fio']);
});
test('cada página de produto tem os sete blocos do esqueleto comum', () => {
  for (const id of ['agroflow', 'crm-os', 'church-manager'])
    expect(PAGINAS.find(p => p.id === id)!.secoes.map(s => s.id)).toEqual(['promessa', 'no', 'demonstracao', 'hoje-e-a-caminho', 'implantacao', 'fatos', 'conversa']);
});
test('promessas conforme a spec', () => {
  expect(PRODUTOS.agroflow.promessa).toBe('Da conversa à carga');
  expect(PRODUTOS['crm-os'].promessa).toBe('Clareza para cada decisão');
  expect(PRODUTOS['church-manager'].promessa).toBe('Da inscrição ao culto');
});
test('nenhum texto usa palavra proibida nem cita cliente', () => {
  const tudo = JSON.stringify([PAGINAS, PRODUTOS]).toLowerCase();
  for (const p of ['extraordin', 'soluções', 'inovador', 'cais', 'l&t', 'paraíso']) expect(tudo).not.toContain(p);
});
test('CRM OS não menciona IA', () => {
  expect(JSON.stringify(PRODUTOS['crm-os'])).not.toMatch(/\bIA\b|intelig[êe]ncia artificial/i);
});
test('AgroFlow publica os dois percentuais', () => {
  expect(PRODUTOS.agroflow.fatos.join(' ')).toMatch(/70%/);
  expect(PRODUTOS.agroflow.fatos.join(' ')).toMatch(/100%/);
});
```

- [ ] **Step 2: Rodar e ver falhar** — `pnpm test conteudo` → FAIL.

- [ ] **Step 3: Implementar os dois arquivos**

`PAGINAS`: transcrever as seções 5, 6 e 7 da spec (títulos, intenções e resumos como estão nas tabelas). `PRODUTOS`: `hoje`, `aCaminho` e `fatos` copiados da seção 4 da spec; `cliente` anônimo ("uma distribuidora de hortifrúti", "um time comercial", "uma igreja com várias unidades"); `cor` dos tokens; `forma` da tabela da seção 9. `aCaminho` do CRM OS é lista vazia.

- [ ] **Step 4: Rodar e ver passar** — `pnpm test conteudo` → PASS.

- [ ] **Step 5: Commit** — `git commit -am "feat(canvas): conteúdo do site e fatos dos produtos"`

---

### Task 3: Geometria do fio

**Files:**
- Create: `canvas/src/lib/fio/formas.ts`, `canvas/src/lib/fio/trilha.ts`
- Test: `canvas/src/lib/fio/fio.test.ts`

**Interfaces:**
- Produces:

```ts
type Ponto = [number, number];
type Forma = 'emaranhado' | 'linha' | 'colunas' | 'rota' | 'etapas' | 'roda';
const N = 360;                                   // toda forma tem N + 1 pontos
const LARGURA = 600, ALTURA = 330;
function forma(nome: Forma): Ponto[];
function interpolar(a: Ponto[], b: Ponto[], k: number): Ponto[];   // k limitado a [0, 1]
function transpor(p: Ponto[]): Ponto[];          // troca x e y, para o celular
function caminhoSvg(p: Ponto[]): string;         // "M x,y L x,y ..." com 1 casa decimal
interface Marco { em: number; forma: Forma }
function quadro(trilha: Marco[], progresso: number): Ponto[];
const TRILHA_HOME: Marco[];
function corEm(progresso: number): string;       // cor do fio na home
```

- [ ] **Step 1: Escrever os testes que falham**

```ts
const FORMAS: Forma[] = ['emaranhado', 'linha', 'colunas', 'rota', 'etapas', 'roda'];
test.each(FORMAS)('%s tem N + 1 pontos dentro da área', nome => {
  const p = forma(nome);
  expect(p).toHaveLength(N + 1);
  for (const [x, y] of p) { expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThanOrEqual(LARGURA); expect(y).toBeGreaterThanOrEqual(0); expect(y).toBeLessThanOrEqual(ALTURA); }
});
test('forma é determinística', () => expect(forma('emaranhado')).toEqual(forma('emaranhado')));
test('linha é horizontal no meio', () => { for (const [, y] of forma('linha')) expect(y).toBe(ALTURA / 2); });
test('roda fecha o círculo', () => { const p = forma('roda'); expect(p[0][0]).toBeCloseTo(p[N][0], 1); expect(p[0][1]).toBeCloseTo(p[N][1], 1); });
test('etapas nunca volta para a esquerda', () => { const p = forma('etapas'); for (let i = 1; i <= N; i++) expect(p[i][0]).toBeGreaterThanOrEqual(p[i - 1][0]); });
test('interpolar respeita os extremos e limita k', () => {
  const a = forma('emaranhado'), b = forma('linha');
  expect(interpolar(a, b, 0)).toEqual(a); expect(interpolar(a, b, 1)).toEqual(b);
  expect(interpolar(a, b, -3)).toEqual(a); expect(interpolar(a, b, 9)).toEqual(b);
});
test('transpor troca os eixos', () => expect(transpor([[10, 20]])).toEqual([[20, 10]]));
test('caminhoSvg começa com M e tem N segmentos L', () => { const d = caminhoSvg(forma('linha')); expect(d.startsWith('M')).toBe(true); expect(d.match(/L/g)).toHaveLength(N); });
test('quadro devolve a forma exata em cada marco e nas pontas', () => {
  expect(quadro(TRILHA_HOME, 0)).toEqual(forma('emaranhado'));
  expect(quadro(TRILHA_HOME, 1)).toEqual(forma('linha'));
  expect(quadro(TRILHA_HOME, 0.46)).toEqual(forma('rota'));
  expect(quadro(TRILHA_HOME, 2)).toEqual(forma('linha'));
});
test('corEm troca de cor dentro de cada prova', () => {
  expect(corEm(0.1)).toBe('#0F2420'); expect(corEm(0.46)).toBe('#157A54');
  expect(corEm(0.56)).toBe('#1D5FA6'); expect(corEm(0.66)).toBe('#B8791A'); expect(corEm(0.9)).toBe('#0F2420');
});
```

- [ ] **Step 2: Rodar e ver falhar** — `pnpm test fio` → FAIL.

- [ ] **Step 3: Implementar `formas.ts`**

Cada forma é uma função de `t = i / N`:

- `emaranhado`: `x = 300 + 185·sin(2π·3t + 0.5)·cos(2π·1.3t) + 38·sin(2π·11t)`, `y = 165 + 105·sin(2π·4.1t + 1)·cos(2π·0.7t) + 24·cos(2π·9t)`, limitado à área.
- `linha`: `x = 40 + 520t`, `y = 165`.
- `colunas`: serpentina em 3 colunas (x inicial 40, 220, 400; largura 160) e 5 linhas por coluna com 48 de passo; colunas ímpares sobem, para que a ligação entre colunas seja curta.
- `rota`: segmentos retos entre as paradas `(40,270) (150,90) (260,210) (370,70) (470,230) (560,120)`, percorridos com comprimento uniforme.
- `etapas`: 8 degraus de `x = 40` a `560`, subindo de `y = 290` a `y = 50`; cada degrau é um trecho horizontal seguido de um vertical.
- `roda`: círculo de centro `(300,165)` e raio `130`, começando e terminando no topo.

- [ ] **Step 4: Implementar `trilha.ts`**

`TRILHA_HOME = [{0,'emaranhado'},{0.20,'emaranhado'},{0.34,'linha'},{0.46,'rota'},{0.56,'etapas'},{0.66,'roda'},{0.78,'linha'},{1,'linha'}]`. `quadro` acha os dois marcos vizinhos e interpola com suavização cúbica de entrada e saída. `corEm`: `[0.40, 0.51)` AgroFlow, `[0.51, 0.61)` CRM OS, `[0.61, 0.72)` Church Manager, tinta no resto.

- [ ] **Step 5: Rodar e ver passar** — `pnpm test fio` → PASS.

- [ ] **Step 6: Commit** — `git commit -am "feat(canvas): geometria e trilha do fio"`

---

### Task 4: Componente Fio e protótipo da home

**Files:**
- Create: `canvas/src/lib/fio/Fio.tsx`, `canvas/src/lib/fio/usarProgresso.ts`
- Create: `canvas/src/paginas/Home.tsx`, `canvas/src/paginas/home.css`, `canvas/src/componentes/Cabecalho.tsx`
- Modify: `canvas/src/rotas.tsx` (rota `/p/home`)
- Test: `canvas/src/lib/fio/Fio.test.tsx`, `canvas/e2e/home.spec.ts`

**Interfaces:**
- Consumes: `quadro`, `caminhoSvg`, `transpor`, `corEm`, `TRILHA_HOME`, `Marco` (Task 3); `PAGINAS`, `PRODUTOS` (Task 2).
- Produces: `<Fio trilha={Marco[]} progresso={number} cor={string} vertical={boolean} />` (SVG fixo atrás do conteúdo, `aria-hidden`, `data-progresso`); `usarProgresso(): number` (0 a 1 pelo scroll da página; fixo quando há `?progresso`; `1` com movimento reduzido); `<Cabecalho />` com o link "KusterTech" para `/p/home`, links para os três produtos, Método e o botão "Mapa da operação". A home aceita `?progresso=0..1` para congelar o fio (usado pelos storyboards da Task 10).

- [ ] **Step 1: Escrever os testes que falham**

```tsx
// Fio.test.tsx
test('desenha o caminho do quadro pedido', () => {
  const { container } = render(<Fio trilha={TRILHA_HOME} progresso={1} cor="#0F2420" vertical={false} />);
  expect(container.querySelector('path')!.getAttribute('d')).toBe(caminhoSvg(forma('linha')));
  expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
});
test('vertical usa a área transposta', () => {
  const { container } = render(<Fio trilha={TRILHA_HOME} progresso={0} cor="#0F2420" vertical />);
  expect(container.querySelector('svg')).toHaveAttribute('viewBox', '0 0 330 600');
});
```

```ts
// e2e/home.spec.ts
test('os oito trechos estão no DOM antes de qualquer scroll', async ({ page }) => {
  await page.goto('/p/home');
  await expect(page.locator('main section')).toHaveCount(8);
  for (const id of ['emaranhado', 'nos', 'primeiro-fio', 'tres-provas', 'em-operacao', 'como-nasce', 'depois-da-entrega', 'seu-fio'])
    await expect(page.locator(`#${id}`)).not.toHaveCSS('opacity', '0');
});
test('título e atalhos dos produtos na primeira tela', async ({ page }) => {
  await page.goto('/p/home');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('O complexo, naturalmente simples.');
  for (const nome of ['AgroFlow', 'CRM OS', 'Church Manager']) await expect(page.getByRole('link', { name: nome }).first()).toBeInViewport();
});
test('o scroll avança o fio', async ({ page }) => {
  await page.goto('/p/home');
  const antes = await page.locator('[data-progresso]').getAttribute('data-progresso');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect.poll(() => page.locator('[data-progresso]').getAttribute('data-progresso')).not.toBe(antes);
});
test('movimento reduzido: fio organizado e mesmo conteúdo', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/p/home');
  await expect(page.locator('[data-progresso]')).toHaveAttribute('data-progresso', '1');
  await expect(page.locator('main section')).toHaveCount(8);
});
test('?progresso congela o fio', async ({ page }) => {
  await page.goto('/p/home?progresso=0.46');
  await expect(page.locator('[data-progresso]')).toHaveAttribute('data-progresso', '0.46');
});
```

- [ ] **Step 2: Rodar e ver falhar** — `pnpm test Fio && pnpm e2e home` → FAIL.

- [ ] **Step 3: Implementar `Fio.tsx` e `usarProgresso.ts`**

`usarProgresso`: se a URL tem `?progresso`, devolve esse valor fixo; se há movimento reduzido, devolve `1`; senão cria um `ScrollTrigger` de `start: 0` a `end: 'max'` e atualiza o estado em `onUpdate`. Liga o Lenis conforme Global Constraints, sincronizado pelo `gsap.ticker` (um único laço de animação). `Fio`: SVG `position: fixed`, `inset: 0`, atrás do conteúdo, traço de 2.2, `data-progresso` com duas casas no máximo.

- [ ] **Step 4: Implementar `Home.tsx`**

Oito `<section id>` a partir de `PAGINAS` (home), com os textos da seção 6 da spec. Título `h1` "O complexo, naturalmente simples.". O trecho `tres-provas` tem um bloco por produto, com a cor de `PRODUTOS`, a promessa e um link "Conhecer o {nome}" para `/p/{id}`; a interação de cada prova entra nas Tasks 7 e 8. O trecho `seu-fio` fecha com "Realize mais, naturalmente." e o botão do mapa. `vertical` do fio quando a largura é menor que 768 px. Cor do fio por `corEm(progresso)`.

- [ ] **Step 5: Rodar e ver passar** — `pnpm test Fio && pnpm e2e home` → PASS nos dois projetos.

- [ ] **Step 6: Commit** — `git commit -am "feat(canvas): fio ligado ao scroll e protótipo da home"`

---

### Task 5: Regras do mapa da operação

**Files:**
- Create: `canvas/src/lib/mapa/nos.ts`, `canvas/src/lib/mapa/regras.ts`
- Test: `canvas/src/lib/mapa/regras.test.ts`

**Interfaces:**
- Consumes: `PRODUTOS`, `IdProduto` (Task 2).
- Produces:

```ts
type Tipo = 'agro' | 'crm' | 'church' | 'outra';
type Tamanho = 'ate5' | '6a20' | '21a50' | 'mais50';
interface No { id: string; rotulo: string; situacao: 'existe' | 'a-caminho' | 'sem-produto'; funcao?: string; hoje?: string }
// `hoje` existe só quando situacao é 'existe': é o texto exato do item de PRODUTOS[produto].hoje em que a função se apoia
const NOS: Record<Tipo, No[]>;
const ROTULO_TIPO: Record<Tipo, string>;  const ROTULO_TAMANHO: Record<Tamanho, string>;
interface Respostas { tipo: Tipo; outraDescricao?: string; nos: string[]; tamanho: Tamanho }
interface Resultado { caminho: IdProduto | 'porta'; frase: string; linhas: No[] }
class RespostasInvalidas extends Error {}
function avaliar(r: Respostas): Resultado;
function mensagemWhatsApp(r: Resultado, nome: string): string;
```

- [ ] **Step 1: Escrever `nos.ts` (conteúdo fixado aqui)**

| Tipo | id | Rótulo | Situação | Função |
|---|---|---|---|---|
| agro | pedidos-whatsapp | Os pedidos chegam por WhatsApp, áudio e foto | existe | Pedidos trazidos do WhatsApp e montados para conferência |
| agro | digitacao | Alguém digita tudo de novo no sistema | existe | Pedido conferido enviado ao ERP |
| agro | compra | Somar o que comprar leva horas | existe | Compra por produto da carga |
| agro | carregamento | Montar a carga e separar por rota é no papel | existe | Mapa de carregamento e separação por rota |
| agro | estoque | Não sei o que sobrou e o que faltou | a-caminho | — |
| agro | entrega | Não tenho comprovante da entrega | a-caminho | — |
| crm | contatos | Os contatos estão espalhados em planilhas e celulares | existe | Ficha completa de cada pessoa, sem duplicados |
| crm | proximo-passo | Ninguém sabe o próximo passo de cada cliente | existe | Funil de 8 etapas com tarefas de cadência |
| crm | passagem | A passagem de quem prospecta para quem vende perde informação | existe | Reuniões com passagem e histórico |
| crm | metas | Só descubro no fim do mês se a meta foi batida | existe | Metas, painel de gestão e TV comercial |
| crm | pos-venda | Depois da venda o cliente some | existe | Acompanhamento de pós-venda |
| crm | conversas | As conversas de WhatsApp ficam fora do sistema | sem-produto | — |
| church | inscricoes | Inscrições e pagamentos de eventos são em planilha | existe | Eventos com ingressos, cupons e cobrança |
| church | checkin | A entrada dos eventos vira fila | existe | Check-in dos inscritos |
| church | culto | O roteiro do culto e as músicas ficam em mensagens | existe | Cultos com roteiro, modelos e músicas |
| church | slides | Montar os slides da pregação toma a semana | existe | Pregações com geração de slides |
| church | financeiro | Contribuições e cobranças são controladas à mão | existe | Financeiro com cobrança pelo Asaas |
| church | escalas | As escalas de voluntários são no grupo | a-caminho | — |
| outra | sistemas | Tenho sistemas que não conversam | sem-produto | — |
| outra | planilhas | A operação vive em planilhas | sem-produto | — |
| outra | whatsapp | Tudo acontece no WhatsApp | sem-produto | — |
| outra | papel | Ainda depende de papel | sem-produto | — |
| outra | pessoa-chave | Só uma pessoa sabe como funciona | sem-produto | — |

Em cada nó `existe`, preencher `hoje` com o item correspondente de `PRODUTOS[...].hoje` (Task 2), copiado sem alteração.

`ROTULO_TIPO`: "uma distribuidora ou atacado de alimentos", "um time comercial", "uma igreja", "outra coisa". `ROTULO_TAMANHO`: "até 5", "de 6 a 20", "de 21 a 50", "mais de 50".

- [ ] **Step 2: Escrever os testes que falham**

```ts
const TIPOS: Tipo[] = ['agro', 'crm', 'church', 'outra'];
const PRODUTO: Record<string, string> = { agro: 'agroflow', crm: 'crm-os', church: 'church-manager' };
test('toda combinação válida de um a três nós devolve resultado coerente', () => {
  for (const tipo of TIPOS) for (const nos of combinacoes(NOS[tipo].map(n => n.id), 1, 3)) {
    const r = avaliar({ tipo, nos, tamanho: '6a20' });
    expect(r.linhas.map(l => l.id)).toEqual(nos);
    const algumExiste = r.linhas.some(l => l.situacao === 'existe');
    expect(r.caminho).toBe(tipo !== 'outra' && algumExiste ? PRODUTO[tipo] : 'porta');
    for (const l of r.linhas) expect(Boolean(l.funcao)).toBe(l.situacao === 'existe');
  }
});
test('toda função citada se apoia em um item da lista "hoje" do produto', () => {
  for (const tipo of ['agro', 'crm', 'church'] as const) for (const no of NOS[tipo].filter(n => n.situacao === 'existe'))
    expect(PRODUTOS[PRODUTO[tipo] as IdProduto].hoje).toContain(no.hoje);
});
test('a frase usa os rótulos', () => {
  expect(avaliar({ tipo: 'church', nos: ['checkin'], tamanho: 'ate5' }).frase)
    .toBe('Minha empresa é uma igreja, o que mais trava é a entrada dos eventos vira fila, e na operação somos até 5 pessoas.');
});
test('rejeita zero nós, quatro nós, nó repetido e nó de outro tipo', () => {
  for (const nos of [[], ['compra', 'estoque', 'entrega', 'digitacao'], ['compra', 'compra'], ['checkin']])
    expect(() => avaliar({ tipo: 'agro', nos, tamanho: 'ate5' })).toThrow(RespostasInvalidas);
});
test.each(['', '   ', undefined])('"outra" sem descrição (%j) usa "outra coisa"', d => {
  expect(avaliar({ tipo: 'outra', outraDescricao: d, nos: ['papel'], tamanho: 'ate5' }).frase).toContain('Minha empresa é outra coisa,');
});
test('"outra" com descrição longa é cortada em 80 caracteres e sem quebras de linha', () => {
  const r = avaliar({ tipo: 'outra', outraDescricao: 'a'.repeat(200) + '\n<b>x</b>', nos: ['papel'], tamanho: 'ate5' });
  expect(r.frase).toContain('Minha empresa é ' + 'a'.repeat(80) + ',');
  expect(r.frase).not.toContain('\n');
});
test('mensagem de WhatsApp traz nome, frase e caminho', () => {
  const m = mensagemWhatsApp(avaliar({ tipo: 'agro', nos: ['compra'], tamanho: '21a50' }), '  Ana  ');
  expect(m.startsWith('Olá, sou Ana.')).toBe(true);
  expect(m).toContain('Somar o que comprar leva horas'.toLowerCase());
  expect(m).toContain('AgroFlow');
});
test('mensagem para a porta seletiva não cita produto', () => {
  const m = mensagemWhatsApp(avaliar({ tipo: 'outra', nos: ['papel'], tamanho: 'ate5' }), 'Ana');
  for (const nome of ['AgroFlow', 'CRM OS', 'Church Manager']) expect(m).not.toContain(nome);
});
```

- [ ] **Step 3: Rodar e ver falhar** — `pnpm test regras` → FAIL.

- [ ] **Step 4: Implementar `regras.ts`**

Formato fixo da frase: `Minha empresa é {tipo}, o que mais trava é {nós em minúscula inicial, separados por "; "}, e na operação somos {tamanho} pessoas.` Formato da mensagem: `Olá, sou {nome}. {frase} O mapa indicou: {nome do produto | "uma conversa sobre algo novo"}.` O nome é aparado; nome vazio vira "Olá.".

- [ ] **Step 5: Rodar e ver passar** — `pnpm test regras` → PASS.

- [ ] **Step 6: Commit** — `git commit -am "feat(canvas): regras e nós do mapa da operação"`

---

### Task 6: Protótipo do mapa da operação

**Files:**
- Create: `canvas/src/paginas/Mapa.tsx`, `canvas/src/paginas/mapa.css`, `canvas/src/lib/mapa/guardar.ts`
- Modify: `canvas/src/rotas.tsx` (rota `/p/mapa`)
- Test: `canvas/src/lib/mapa/guardar.test.ts`, `canvas/e2e/mapa.spec.ts`

**Interfaces:**
- Consumes: `avaliar`, `mensagemWhatsApp`, `NOS`, `ROTULO_TIPO`, `ROTULO_TAMANHO`, `Respostas` (Task 5); `Fio`, `forma`, `interpolar` (Tasks 3 e 4); `PRODUTOS` (Task 2).
- Produces: `ler(): Partial<Respostas>` e `gravar(r: Partial<Respostas>): void` (chave `kt.mapa.v1`); a rota `/p/mapa` aceita `?tipo=agro|crm|church` (pré-preenche o passo 1), `?estado=passo1|passo2|passo3|resultado-produto|resultado-porta|envio-falhou` (fixa um estado com respostas de exemplo, para as pranchas da Task 10) e `?envio=falha` (simula falha do registro).

- [ ] **Step 1: Escrever os testes que falham**

```ts
// guardar.test.ts
test('gravar e ler devolvem as respostas', () => { gravar({ tipo: 'crm', nos: ['metas'] }); expect(ler()).toEqual({ tipo: 'crm', nos: ['metas'] }); });
test('JSON corrompido devolve vazio', () => { localStorage.setItem('kt.mapa.v1', '{nao'); expect(ler()).toEqual({}); });
test('armazenamento bloqueado não lança', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('bloqueado'); });
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('bloqueado'); });
  expect(ler()).toEqual({}); expect(() => gravar({ tipo: 'agro' })).not.toThrow();
});
test('valor de tipo desconhecido é descartado', () => { localStorage.setItem('kt.mapa.v1', '{"tipo":"banco","nos":"x"}'); expect(ler()).toEqual({}); });
```

```ts
// e2e/mapa.spec.ts
test('do primeiro passo ao envio, só com cliques', async ({ page }) => {
  await page.goto('/p/mapa');
  await page.getByRole('radio', { name: 'uma igreja' }).check();
  await page.getByRole('checkbox', { name: /entrada dos eventos/ }).check();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByRole('radio', { name: 'de 6 a 20' }).check();
  await expect(page.getByRole('heading', { name: 'Church Manager' })).toBeVisible();
  await expect(page.getByText('Check-in dos inscritos')).toBeVisible();
  await expect(page.getByLabel('Seu nome')).toBeVisible();          // contato só depois do resultado
  await page.getByLabel('Seu nome').fill('Ana');
  await page.getByLabel('WhatsApp ou e-mail').fill('ana@exemplo.com');
  await page.getByRole('button', { name: 'Enviar meu mapa' }).click();
  await expect(page.getByTestId('mensagem')).toContainText('Olá, sou Ana.');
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
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0);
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
  await expect(page.locator(':focus-visible')).toHaveCount(1);   // o foco continua visível
});
test('WhatsApp e agenda ficam visíveis em todos os passos', async ({ page }) => {
  for (const e of ['passo1', 'passo2', 'passo3', 'resultado-produto']) {
    await page.goto(`/p/mapa?estado=${e}`);
    await expect(page.getByRole('link', { name: 'Falar pelo WhatsApp' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Marcar uma conversa' })).toBeVisible();
  }
});
```

- [ ] **Step 2: Rodar e ver falhar** — `pnpm test guardar && pnpm e2e mapa` → FAIL.

- [ ] **Step 3: Implementar `guardar.ts`** — `ler` valida `tipo`, `tamanho` e `nos` (array de strings) e devolve `{}` em qualquer erro.

- [ ] **Step 4: Implementar `Mapa.tsx`**

A frase com lacunas é a interface: o passo 1 são rádios, o passo 2 são caixas de seleção (até três; as demais ficam desabilitadas) com o botão "Continuar", o passo 3 são rádios e conclui sozinho. Escolher "outra coisa" mostra um campo de texto opcional (`maxLength` 80). Ao lado, um `Fio` próprio: progresso `0` no passo 1, `0.15` por nó escolhido, e `1` no resultado, indo de `emaranhado` para a `forma` do produto indicado (`colunas` para a porta); os rótulos dos nós aparecem como legenda do desenho. O resultado mostra título (nome do produto ou "Algo novo"), a frase, uma linha por nó ("Já existe: {funcao}", "A caminho" ou "Ainda não existe") e, para a porta, os três avisos da seção 8 da spec. Depois do resultado: campos "Seu nome" e "WhatsApp ou e-mail", linha de consentimento com link para `/p/privacidade`, botão "Enviar meu mapa". O envio do protótipo não chama servidor: mostra a mensagem em `data-testid="mensagem"`, um botão "Copiar" e um link `https://wa.me/?text=…`; com `?envio=falha` mostra também o alerta. Os links "Falar pelo WhatsApp" e "Marcar uma conversa" apontam para `#` nesta fase.

- [ ] **Step 5: Rodar e ver passar** — `pnpm test guardar && pnpm e2e mapa` → PASS nos dois projetos.

- [ ] **Step 6: Commit** — `git commit -am "feat(canvas): protótipo do mapa da operação"`

---

### Task 7: Demonstração e página do AgroFlow

**Files:**
- Create: `canvas/src/demos/agroflow/exemplo.ts`, `canvas/src/demos/agroflow/maquina.ts`, `canvas/src/demos/agroflow/Demo.tsx`
- Create: `canvas/src/paginas/Produto.tsx`, `canvas/src/paginas/produto.css`
- Modify: `canvas/src/rotas.tsx` (rota `/p/agroflow`), `canvas/src/paginas/Home.tsx` (prova do AgroFlow)
- Test: `canvas/src/demos/agroflow/maquina.test.ts`, `canvas/e2e/agroflow.spec.ts`

**Interfaces:**
- Consumes: `PRODUTOS`, `PAGINAS` (Task 2); `Fio`, `usarProgresso`, `Marco` (Tasks 3 e 4).
- Produces:

```ts
interface Linha { produto: string; quantidade: number; unidade: 'cx' | 'mç'; situacao: 'conferido' | 'duvida'; pergunta?: string }
interface Estado { fase: 'conferindo' | 'confirmado' | 'enviado'; linhas: Linha[] }
type Acao = { tipo: 'resolver'; indice: number; quantidade: number } | { tipo: 'confirmar' } | { tipo: 'enviar' };
function reduzir(e: Estado, a: Acao): Estado;
function totalPorProduto(linhas: Linha[]): { produto: string; quantidade: number; unidade: string }[];
const CONVERSA: { de: 'cliente'; tipo: 'texto' | 'audio' | 'foto'; texto: string }[];
const PEDIDO_INICIAL: Estado;
```

`<Produto id={IdProduto} demo={ReactNode} trilha={Marco[]} />` renderiza os sete blocos do esqueleto comum e é reutilizado na Task 8. `<Demo compacta />` é a versão usada na home.

- [ ] **Step 1: Escrever `exemplo.ts`**

`CONVERSA`: texto "Bom dia, pedido de amanhã: 12 cx de alface crespa e 8 cx de rúcula"; áudio (transcrito) "manda também dez maços de cebolinha"; foto (legenda) "Lista escrita à mão: 5 cx tomate"; texto "e a couve, aquele de sempre". `PEDIDO_INICIAL`: quatro linhas conferidas (alface crespa 12 cx, rúcula 8 cx, cebolinha 10 mç, tomate 5 cx) e uma em dúvida (couve, quantidade 0, pergunta "Quantas caixas de couve? Na última carga foram 6.").

- [ ] **Step 2: Escrever os testes que falham**

```ts
test('não confirma com dúvida aberta', () => expect(reduzir(PEDIDO_INICIAL, { tipo: 'confirmar' })).toEqual(PEDIDO_INICIAL));
test('resolver a dúvida grava a quantidade e marca conferido', () => {
  const e = reduzir(PEDIDO_INICIAL, { tipo: 'resolver', indice: 4, quantidade: 6 });
  expect(e.linhas[4]).toMatchObject({ quantidade: 6, situacao: 'conferido' });
});
test('resolver com quantidade zero, negativa ou índice inexistente não muda nada', () => {
  for (const a of [{ indice: 4, quantidade: 0 }, { indice: 4, quantidade: -2 }, { indice: 9, quantidade: 3 }])
    expect(reduzir(PEDIDO_INICIAL, { tipo: 'resolver', ...a })).toEqual(PEDIDO_INICIAL);
});
test('só envia depois de confirmar', () => {
  const resolvido = reduzir(PEDIDO_INICIAL, { tipo: 'resolver', indice: 4, quantidade: 6 });
  expect(reduzir(resolvido, { tipo: 'enviar' }).fase).toBe('conferindo');
  expect(reduzir(reduzir(resolvido, { tipo: 'confirmar' }), { tipo: 'enviar' }).fase).toBe('enviado');
});
test('total por produto soma linhas do mesmo produto e unidade', () => {
  expect(totalPorProduto([{ produto: 'couve', quantidade: 6, unidade: 'cx', situacao: 'conferido' }, { produto: 'couve', quantidade: 2, unidade: 'cx', situacao: 'conferido' }]))
    .toEqual([{ produto: 'couve', quantidade: 8, unidade: 'cx' }]);
});
```

```ts
// e2e/agroflow.spec.ts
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
  await expect(page).toHaveURL(/\/p\/mapa\?tipo=agro/);
});
```

- [ ] **Step 3: Rodar e ver falhar** — `pnpm test maquina && pnpm e2e agroflow` → FAIL.

- [ ] **Step 4: Implementar `maquina.ts`, `Demo.tsx` e `Produto.tsx`**

`Demo`: conversa à esquerda e pedido à direita (empilhados no celular); a linha em dúvida mostra a pergunta redigida e o botão "Responder: 6 caixas"; depois de enviado, mostra "Compra por produto" (tabela de `totalPorProduto`) e "Mapa de carregamento" (as mesmas linhas agrupadas na rota de exemplo "Rota 1"). Rótulo "dados de exemplo" sempre visível. `Produto`: sete seções com os ids da Task 2; selo "Em operação, abrindo para novos clientes"; fio com a cor e a `forma` do produto, indo de `emaranhado` (0) à forma (0.5) e a `linha` (1). O link do bloco `conversa` aponta para `/p/mapa?tipo={agro|crm|church}`. Na home, a prova do AgroFlow passa a usar `<Demo compacta />` (só conversa, pedido e o botão de resolver a dúvida).

- [ ] **Step 5: Rodar e ver passar** — `pnpm test maquina && pnpm e2e agroflow home` → PASS.

- [ ] **Step 6: Commit** — `git commit -am "feat(canvas): demonstração e página do AgroFlow"`

---

### Task 8: Páginas de CRM OS, Church Manager, Método e Privacidade

**Files:**
- Create: `canvas/src/demos/Roteiro.tsx`, `canvas/src/paginas/Metodo.tsx`, `canvas/src/paginas/Privacidade.tsx`
- Modify: `canvas/src/rotas.tsx`, `canvas/src/paginas/Home.tsx` (provas do CRM OS e do Church Manager), `canvas/src/main.tsx` (transição entre páginas)
- Test: `canvas/e2e/paginas.spec.ts`

**Interfaces:**
- Consumes: `Produto` (Task 7); `PRODUTOS`, `PAGINAS` (Task 2).
- Produces: `<Roteiro passos={{ titulo: string; descricao: string }[]} />`, um storyboard clicável (um passo por vez, botões "Anterior" e "Próximo") usado no lugar das demonstrações que só serão construídas na fase 3.

- [ ] **Step 1: Escrever os testes que falham**

```ts
for (const [rota, promessa, passos] of [
  ['/p/crm-os', 'Clareza para cada decisão', 4],
  ['/p/church-manager', 'Da inscrição ao culto', 4],
] as const) test(`${rota}: sete blocos, promessa e roteiro da demonstração`, async ({ page }) => {
  await page.goto(rota);
  await expect(page.locator('main section')).toHaveCount(7);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(promessa);
  for (let i = 1; i < passos; i++) await page.getByRole('button', { name: 'Próximo' }).click();
  await expect(page.getByRole('button', { name: 'Próximo' })).toBeDisabled();
});
test('CRM OS não menciona IA', async ({ page }) => {
  await page.goto('/p/crm-os');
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
  await page.getByRole('link', { name: 'KusterTech' }).click();
  await expect(page).toHaveURL(/\/p\/home/);
});
test('Privacidade diz quais dados o mapa coleta', async ({ page }) => {
  await page.goto('/p/privacidade');
  for (const t of ['nome', 'WhatsApp ou e-mail', 'respostas do mapa']) await expect(page.locator('main')).toContainText(t);
});
```

- [ ] **Step 2: Rodar e ver falhar** — `pnpm e2e paginas` → FAIL.

- [ ] **Step 3: Implementar**

Roteiros (texto dos passos, da seção 7 da spec):

- CRM OS: "Arrastar a oportunidade para a próxima etapa do funil" · "Registrar um contato: a próxima tarefa é criada sozinha" · "Passar de quem prospecta para quem vende, com o histórico junto" · "A meta do dia aparece na TV da sala".
- Church Manager: "Abrir um evento com ingressos" · "Fazer o check-in de um inscrito na entrada" · "Montar o roteiro do culto arrastando músicas de um modelo" · "Gerar os slides da pregação a partir do texto".

`Metodo`: as dez etapas da seção 5 do briefing (compreensão do negócio, investigação dos problemas, planejamento estratégico, definição do produto, prototipação, arquitetura tecnológica, desenvolvimento, validação e qualidade, implantação, evolução contínua). Em cada uma, `decide`: "uma pessoa"; `executa`: "o motor, com conferência" nas etapas de prototipação a evolução contínua e "uma pessoa, com apoio do motor" nas quatro primeiras. Um bloco final "Depois da entrega" descreve desenvolvimento e suporte pelo mesmo motor, sem detalhar o suporte (pendência da spec). `Privacidade`: dados coletados, finalidade (responder ao contato), e que o mapa fica salvo só no navegador até o envio. Transição entre páginas: envolver a navegação do roteador em `document.startViewTransition` quando existir e não houver movimento reduzido; sem a API, navegação comum. Na home, as provas do CRM OS e do Church Manager mostram o primeiro passo do respectivo roteiro.

- [ ] **Step 4: Rodar e ver passar** — `pnpm e2e paginas home` → PASS.

- [ ] **Step 5: Commit** — `git commit -am "feat(canvas): páginas de CRM OS, Church Manager, Método e Privacidade"`

---

### Task 9: Verificações transversais

**Files:**
- Create: `canvas/e2e/transversal.spec.ts`
- Modify: os arquivos de página que falharem

**Interfaces:**
- Consumes: `ROTAS` (Task 1).

- [ ] **Step 1: Escrever os testes**

```ts
const PAGINAS_P = ['/p/home', '/p/agroflow', '/p/crm-os', '/p/church-manager', '/p/metodo', '/p/mapa', '/p/privacidade'];
for (const rota of PAGINAS_P) {
  test(`${rota} não rola na horizontal`, async ({ page }) => {
    await page.goto(rota);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
  test(`${rota} passa na verificação de acessibilidade AA`, async ({ page }) => {
    await page.goto(rota);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(r.violations).toEqual([]);
  });
  test(`${rota} mostra o h1 logo e nunca escondido`, async ({ page }) => {
    await page.goto(rota, { waitUntil: 'domcontentloaded' });
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toBeVisible({ timeout: 1000 });
    await expect(h1).not.toHaveCSS('opacity', '0');
  });
}
test('nenhuma página usa palavra proibida', async ({ page }) => {
  for (const rota of PAGINAS_P) { await page.goto(rota); await expect(page.locator('body')).not.toContainText(/extraordin|soluções|inovador/i); }
});
```

O app da fase 0 é renderizado no navegador, então a exigência da spec de renderizar a primeira tela sem JavaScript vale só a partir da fase 1; aqui o terceiro teste cobre o que dá para provar (título visível logo e nunca escondido).

- [ ] **Step 2: Rodar e ver o que falha** — `pnpm e2e transversal` → anotar as falhas.

- [ ] **Step 3: Corrigir e rodar** — `pnpm e2e transversal` Corrigir cada falha no arquivo da página e rodar `pnpm e2e transversal` nos projetos `computador` e `celular` até PASS.

- [ ] **Step 4: Commit** — `git commit -am "test(canvas): rolagem horizontal, acessibilidade e texto em todas as páginas"`

---

### Task 10: O quadro (canvas) e a prancha de sistema visual

**Files:**
- Create: `canvas/src/quadro/Quadro.tsx`, `canvas/src/quadro/Prancha.tsx`, `canvas/src/quadro/pranchas.ts`, `canvas/src/quadro/quadro.css`
- Create: `canvas/src/paginas/SistemaVisual.tsx`, `canvas/README.md`
- Modify: `canvas/src/rotas.tsx` (rotas `/` e `/p/sistema-visual`), `canvas/src/estilo/tokens.css`
- Test: `canvas/src/quadro/pranchas.test.ts`, `canvas/e2e/quadro.spec.ts`

**Interfaces:**
- Consumes: `PAGINAS` (Task 2); os parâmetros `?progresso` (Task 4) e `?estado` (Task 6).
- Produces:

```ts
interface DefPrancha { id: string; grupo: 'Mapa do site' | 'Páginas' | 'Storyboard do fio' | 'Estados do mapa' | 'Fluxo de conversão' | 'Sistema visual';
  titulo: string; src?: string; largura: 1440 | 390; altura: number; x: number; y: number }
const PRANCHAS: DefPrancha[];
```

`/p/sistema-visual?tipo=a|b|c` troca o par de fontes de toda a página: `a` Bricolage Grotesque + Instrument Sans, `b` Archivo + Archivo, `c` Schibsted Grotesk + Instrument Sans. O mesmo parâmetro `?tipo` é aceito por todas as rotas `/p/*` (aplicado em `main.tsx` como `data-tipo` no `<html>`).

- [ ] **Step 1: Escrever os testes que falham**

```ts
// pranchas.test.ts
test('toda página tem prancha de computador e de celular', () => {
  for (const p of PAGINAS) for (const largura of [1440, 390])
    expect(PRANCHAS.some(x => x.grupo === 'Páginas' && x.src === `/p/${p.id}` && x.largura === largura)).toBe(true);
});
test('o storyboard do fio tem um quadro por marco da trilha', () => {
  expect(PRANCHAS.filter(p => p.grupo === 'Storyboard do fio').map(p => p.src))
    .toEqual([0, 0.2, 0.34, 0.46, 0.56, 0.66, 0.78, 1].map(k => `/p/home?progresso=${k}`));
});
test('os seis estados do mapa têm prancha de computador e de celular', () => {
  for (const e of ['passo1', 'passo2', 'passo3', 'resultado-produto', 'resultado-porta', 'envio-falhou'])
    expect(PRANCHAS.filter(p => p.src === `/p/mapa?estado=${e}`)).toHaveLength(2);
});
test('pranchas não se sobrepõem', () => {
  const r = PRANCHAS.map(p => ({ id: p.id, x1: p.x, y1: p.y, x2: p.x + p.largura * 0.4, y2: p.y + p.altura * 0.4 }));
  for (const a of r) for (const b of r) if (a.id < b.id)
    expect(a.x2 <= b.x1 || b.x2 <= a.x1 || a.y2 <= b.y1 || b.y2 <= a.y1, `${a.id} × ${b.id}`).toBe(true);
});
test('ids únicos', () => expect(new Set(PRANCHAS.map(p => p.id)).size).toBe(PRANCHAS.length));
```

```ts
// e2e/quadro.spec.ts
test('o quadro mostra os seis grupos e carrega as pranchas', async ({ page }) => {
  await page.goto('/');
  for (const g of ['Mapa do site', 'Páginas', 'Storyboard do fio', 'Estados do mapa', 'Fluxo de conversão', 'Sistema visual'])
    await expect(page.getByRole('heading', { name: g })).toBeAttached();
  await expect(page.locator('iframe').first()).toBeAttached();
});
test('o índice leva a um grupo', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Estados do mapa' }).click();
  await expect(page.getByRole('heading', { name: 'Estados do mapa' })).toBeInViewport();
});
test('abrir uma prancha leva ao protótipo em tela cheia', async ({ page }) => {
  await page.goto('/');
  const [nova] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link', { name: 'Abrir Home (computador)' }).click()]);
  await expect(nova).toHaveURL(/\/p\/home/);
});
test('a prancha de sistema visual troca o par de fontes', async ({ page }) => {
  await page.goto('/p/sistema-visual?tipo=b');
  await expect(page.locator('html')).toHaveAttribute('data-tipo', 'b');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('font-family', /Archivo/);
});
```

- [ ] **Step 2: Rodar e ver falhar** — `pnpm test pranchas && pnpm e2e quadro` → FAIL.

- [ ] **Step 3: Implementar**

`Quadro`: `TransformWrapper` do react-zoom-pan-pinch (zoom de 0.05 a 1.5, arrasto, roda do mouse, pinça) e um índice fixo com um botão por grupo, que centraliza o grupo. `Prancha`: moldura com título, medida ("1440" ou "390"), um `<iframe src loading="lazy">` no tamanho real reduzido por `transform: scale(0.4)`, e o link "Abrir {titulo} ({computador|celular})" com `target="_blank"`. Grupos sem `src`: "Mapa do site" (as sete páginas como caixas ligadas por linhas, geradas de `PAGINAS`, com a função de cada uma) e "Fluxo de conversão" (três trilhas desenhadas: home → prova → produto → mapa; produto → mapa pré-preenchido; qualquer página → WhatsApp ou agenda). Em cada prancha de página, uma coluna lateral lista as seções com a intenção comercial, de `PAGINAS`. `SistemaVisual`: os cinco tokens de cor com nome e valor, a escala tipográfica (h1, h2, texto, legenda), o nome de cada produto na cor dele com o fio na `forma` do produto, e três botões que trocam `?tipo`. `tokens.css`: regras `[data-tipo="b"]` e `[data-tipo="c"]` redefinindo `--fonte-titulo` e `--fonte-texto`.

- [ ] **Step 4: Escrever `canvas/README.md`**

Como rodar (`pnpm --dir canvas dev`, porta 5180), o que é cada grupo do quadro, os parâmetros de URL (`progresso`, `estado`, `tipo`, `envio`), como acrescentar uma prancha (uma entrada em `pranchas.ts`), o que é protótipo real (fio, demonstração do AgroFlow, mapa) e o que é roteiro (CRM OS, Church Manager), e os critérios que ficam para a fase 1 (renderização sem JavaScript, orçamento de desempenho, registro do envio no servidor).

- [ ] **Step 5: Rodar tudo** — `pnpm test && pnpm e2e && pnpm build` → PASS.

- [ ] **Step 6: Commit** — `git commit -am "feat(canvas): quadro com pranchas, storyboards, estados e sistema visual"`

---

## Encerramento da fase

Depois da Task 10, abrir o quadro com o Paulo e colher as decisões que a fase 0 existe para tomar:

1. O par de fontes (`a`, `b` ou `c`) e ajustes nos tokens de cor.
2. Se o gesto do fio na home convence, no computador e no celular.
3. Se o mapa da operação cabe em menos de um minuto e se a lista de nós precisa de correção.
4. Se a demonstração do AgroFlow é o modelo certo para as outras duas.

As respostas atualizam a spec antes do plano da fase 1.
