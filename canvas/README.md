# Canvas do novo site da KusterTech (fase 0)

Ferramenta de validação da experiência antes do código definitivo. Não é o site: é um app isolado, que não toca o site atual na raiz do repositório.

Spec: `../docs/superpowers/specs/2026-12-06-kustertech-site-design.md`

## Rodar

```bash
pnpm --dir canvas install
```

```bash
pnpm --dir canvas dev
```

Abre em `http://localhost:5180`. Testes: `pnpm --dir canvas test` (unitários) e `pnpm --dir canvas e2e` (navegador, em largura de computador e de celular).

## O quadro (`/`)

Arraste para mover; roda do mouse ou pinça para aproximar. O índice no topo leva a cada grupo. Cada prancha com o link "Abrir" é o protótipo real, e o link abre a página em tela cheia.

| Grupo | O que mostra |
|---|---|
| Mapa do site | As sete páginas e a função de cada uma |
| Fluxo de conversão | Os três caminhos até o contato |
| Sistema visual | Cores, escala tipográfica, família dos produtos e a troca de fontes |
| Páginas | Cada página em 1440 e em 390 de largura, com as seções e a intenção comercial de cada uma |
| Storyboard do fio | O trecho "o primeiro fio" da home, do emaranhado à linha |
| Estados do mapa | Os seis estados do mapa da operação, em computador e celular |

Para acrescentar uma prancha, inclua uma entrada em `src/quadro/pranchas.ts`. O teste `pranchas.test.ts` reprova pranchas sobrepostas.

## Parâmetros de URL

| Parâmetro | Onde | Efeito |
|---|---|---|
| `?progresso=0..1` | `/p/home` | Congela o fio do trecho "o primeiro fio" nesse ponto |
| `?sem-abertura` | `/p/home` | Pula a abertura |
| `?estado=passo1\|passo2\|passo3\|resultado-produto\|resultado-porta\|envio-falhou` | `/p/mapa` | Fixa um estado com respostas de exemplo |
| `?tipo=agro\|crm\|church` | `/p/mapa` | Abre o mapa com o tipo de empresa preenchido |
| `?envio=falha` | `/p/mapa` | Simula falha no registro do envio |
| `?tipo=a\|b\|c` | `/p/sistema-visual` e demais páginas | Troca o par de fontes |

## O que funciona de verdade e o que é roteiro

- Funciona: o fio, o mapa da operação (sem registro no servidor) e o modo demonstração dos três produtos.
- Modo demonstração: as telas reais de cada produto, navegáveis, com dados fictícios. No AgroFlow a primeira tela é interativa (conferir um pedido).
- As capturas e como refazê-las estão em `scripts/capturas/`.
- Os links "Falar pelo WhatsApp" e "Marcar uma conversa" ainda não levam a lugar nenhum: faltam o número e a ferramenta de agenda.

## Onde está cada coisa

| Pasta | Conteúdo | Destino na fase 1 |
|---|---|---|
| `src/lib/conteudo` | Páginas, seções, fatos dos produtos | Coleções de conteúdo do Astro |
| `src/lib/fio` | Geometria, trilha e componente do fio | Movido como está |
| `src/lib/mapa` | Nós, regras e armazenamento local do mapa | Movido como está |
| `src/demos` | Demonstração do AgroFlow e roteiros | Ilhas React |
| `src/site` | Direção de arte: três vozes, o nó (`Sinal`), peças reconstituídas (`Objetos`), topo, rodapé e movimento | Vira o sistema visual do site |
| `src/paginas` | Protótipos das páginas | Reescritas em Astro |
| `src/quadro` | O quadro e as pranchas | Continua aqui, como ferramenta |

Só entra em `src/lib/conteudo/produtos.ts` o que está na seção 4 da spec.

## Critérios que ficam para a fase 1

- Primeira tela renderizada sem JavaScript (aqui o app é montado no navegador).
- Orçamento de desempenho (LCP, INP, CLS) medido a cada alteração.
- Registro do envio do mapa no servidor e medição dos eventos.
- Valores finais de cor: o verde e o âmbar dos produtos não têm contraste suficiente como texto sobre o fundo claro, então cada produto tem um segundo tom (`corTexto`) para texto e botões.

## Direção de arte

- Paleta da marca: Midnight, Signal Blue, Sky Blue, Ice, Off-white e Mint. "Tech" em Signal Blue.
- Três vozes: grotesca leve nos títulos, serifada em itálico para a decisão de uma pessoa, monoespaçada para o que o sistema faz.
- Sem logotipos nem símbolos: a marca é o nome; cada produto se distingue pela cor.
- O que ocupa a tela são capturas reais dos produtos. Nada de peças inventadas, falas atribuídas a pessoas ou menção a empresas que usam os produtos.
- Aberturas de produto e a seção dos três produtos ficam em fundo escuro; o resto alterna Off-white e Ice.
