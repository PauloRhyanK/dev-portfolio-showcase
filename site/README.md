# Site da KusterTech

O site novo: sete páginas em HTML estático (Astro), com componentes React só onde há interação. O site antigo, na raiz do repositório, continua no ar até a fase 3.

Spec: `../docs/superpowers/specs/2026-12-06-kustertech-site-design.md`

## Rodar

```bash
pnpm --dir site install
```

```bash
pnpm --dir site dev
```

Abre em `http://localhost:4331`. Para ver o site como ele vai ao ar:

```bash
pnpm --dir site build && pnpm --dir site servir
```

## Verificar

| Comando | O que confere |
|---|---|
| `pnpm --dir site tipos` | Tipos dos arquivos `.ts` e `.tsx` |
| `pnpm --dir site test` | Regras do mapa, conteúdo, fio, metadados (Vitest) |
| `pnpm --dir site e2e` | As páginas no navegador, em computador e celular: conteúdo, sem JavaScript, acessibilidade AA, larguras de 360 a 1920 px (Playwright) |
| `pnpm --dir site medir` | Velocidade em celular com 4G lento: LCP até 2,0 s, CLS até 0,05, bloqueio até 200 ms (Lighthouse). Rode o `build` antes |

`node scripts/foto.mjs /rota arquivo.png [largura] [altura]` tira a foto de uma página inteira do site construído, para conferência visual.

## Onde fica cada coisa

| Pasta | Conteúdo |
|---|---|
| `src/pages/` | As páginas: `index`, `[produto]` (AgroFlow, CRM OS, Church Manager), `metodo`, `mapa`, `privacidade`, `404` |
| `src/layouts/Base.astro` | Cabeça do documento, topo, rodapé, abertura e o script de movimento |
| `src/lib/conteudo/` | Todo o texto e os dados: `produtos.ts` (fonte única dos produtos), `seo.ts` (título e descrição de cada página), `contato.ts`, `telas.ts` (imagens otimizadas) |
| `src/lib/mapa/` | Regras do mapa da operação (`regras.ts`), opções (`nos.ts`), desenho do nó e o envio (`registrar.ts`, que a fase 2 liga ao servidor) |
| `src/componentes/` | Ilhas React (`ModoDemo`, `MapaDaOperacao`, `fluxo/`, `FioDaTese`, `FioEscalado`), componentes Astro (`Topo`, `Rodape`, `Print`, `Acompanhamento`) e os estilos |
| `src/assets/telas/` | As capturas dos produtos. Os roteiros que as produzem estão em `../canvas/scripts/capturas/` |
| `src/scripts/` | Movimento (GSAP e Lenis), carregado depois da página |

## Regras de conteúdo

Valem para todo texto, imagem e dado (seção 3 da spec). Os testes de `e2e/transversal.spec.ts` reprovam parte delas.

- Só o que é real: sem logotipos ou símbolos criados, sem falas atribuídas a pessoas, sem numeração decorativa.
- Não citar quem usa os produtos: nada de clientes, "empresas reais" ou "em operação".
- Telas reais com dados fictícios, distantes da realidade de qualquer cliente, e o aviso "dados demonstrativos" em toda tela.
- Menos texto, mais desenho: o que puder ser fluxo, galeria ou diagrama não vira parágrafo.
- Não usar "motor", "extraordinário", "soluções", "inovador".
- Só afirmar como pronta a função que existe; o resto aparece como "a caminho", e a tela leva "em desenvolvimento".

## Parâmetros de URL

| Parâmetro | Onde | Efeito |
|---|---|---|
| `?sem-abertura` | `/` | Pula a abertura com o nome da marca |
| `?progresso=0..1` | `/` | Congela o fio da tese nesse ponto |
| `?tipo=agro\|crm\|church` | `/mapa` | Abre o mapa com o tipo de empresa preenchido |
| `?estado=passo1\|passo2\|passo3\|resultado-produto\|resultado-porta\|envio-falhou` | `/mapa` | Fixa um estado com respostas de exemplo |
| `?envio=falha` | `/mapa` | Simula falha no registro do envio |

## O que ainda não está aqui

- Fase 2: registro do mapa no servidor, e-mail e medição de visitas. Hoje o envio do mapa só monta a mensagem do WhatsApp.
- Fase 3: hospedagem, domínio e a troca do site antigo.
- O texto da página de privacidade precisa de revisão antes do lançamento.
