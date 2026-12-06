# Canvas do site da KusterTech

Ferramenta de validação: um quadro com pranchas que mostram as páginas do site lado a lado, em computador e celular. As páginas vivem em `../site/`; o canvas só as exibe. A única tela própria além do quadro é a prancha de sistema visual.

Spec: `../docs/superpowers/specs/2026-12-06-kustertech-site-design.md`

## Rodar

O quadro precisa do site rodando ao lado (em `http://localhost:4331`; outro endereço: variável `VITE_SITE_URL`).

```bash
pnpm --dir site dev
```

```bash
pnpm --dir canvas dev
```

Abre em `http://localhost:5180`. Testes: `pnpm --dir canvas test` (unitários) e `pnpm --dir canvas e2e` (navegador; sobe o site construído sozinho).

## O quadro (`/`)

Arraste para mover; roda do mouse ou pinça para aproximar. O índice no topo leva a cada grupo. Cada prancha com o link "Abrir" é a página do site, e o link a abre em tela cheia.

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

`?tipo=a|b|c` em `/p/sistema-visual` troca o par de fontes. Os parâmetros das páginas (`?progresso`, `?estado`, `?sem-abertura`) estão no README do site.

## Capturas

As telas dos produtos e os roteiros que as produzem estão em `scripts/capturas/`; as imagens ficam em `../site/src/assets/telas/`.
