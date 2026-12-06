# KusterTech — Reconstrução do site: especificação de design

Data: 2026-12-06 · Revisão 2, depois da fase 0 · Substitui por inteiro o site atual deste repositório.

A revisão 1 foi escrita antes do protótipo. Esta revisão registra o que o Paulo decidiu vendo o protótipo em `canvas/`, que é a referência visual e de comportamento do site. Onde este texto e o protótipo divergirem, vale o protótipo.

## 1. Objetivo

Reconstruir kustertech.com como vitrine dos três produtos e canal de aquisição. O visitante deve conseguir entender cada produto batendo o olho, ver as telas reais e iniciar uma conversa sem atrito.

Critérios de sucesso:

- Cada página se entende olhando, com pouco texto: desenho, tela real ou fluxo no lugar de parágrafo.
- Cada página de produto funciona como landing independente, com modo demonstração.
- Nada no site é inventado e nada cita quem usa os produtos (seção 3).
- O site cumpre os limites de qualidade da seção 9.

## 2. Posicionamento

Casa de produtos digitais. Nas palavras do Paulo: "Criamos produtos extraordinários para que pessoas e empresas possam realizar mais, naturalmente." Essência: "Potencial com naturalidade."

- O site mostra três produtos que a KusterTech tem e o que eles têm em comum.
- Além dos produtos, há uma porta para construir algo novo, apresentada como "dá para construir, e você não começa do zero".
- O leitor da home é o dono ou gestor não técnico de uma operação complexa.

## 3. Regras de conteúdo

Estas regras vieram do Paulo e valem para todo texto, imagem e dado do site.

| Regra | Detalhe |
|---|---|
| Só o que é real | Sem logotipos ou símbolos criados, sem falas atribuídas a pessoas, sem objetos ou peças fictícias, sem numeração decorativa. |
| Não citar quem usa | Nenhuma menção a clientes, a "empresas reais", a "em operação" ou a números de operação de cliente. |
| Telas reais, dados fictícios | As capturas vêm dos produtos rodando. Não basta trocar nomes: o conteúdo tem que ficar distante da realidade de qualquer cliente (outro ramo, outros nomes, outra escala de valores). As cores do produto ficam. Os números mostram uma operação indo bem. |
| Aviso em toda demonstração | Toda tela real leva o aviso "dados demonstrativos", ao lado dela e, quando possível, dentro da imagem. |
| Menos texto, mais desenho | Títulos em uma ou duas linhas. Nada de rótulos e legendas empilhados. O que puder ser fluxo, galeria ou diagrama não vira parágrafo. |
| Vocabulário | Não usar "motor": é "uma pessoa decide com você" e "nossa IA faz o trabalho pesado". Não usar "extraordinário", "soluções", "inovador" no texto do site. |
| Funções | Só afirmar como pronta a função que existe. O que vem depois aparece separado, como "a caminho". Telas de função não pronta levam "em desenvolvimento". |

Os roteiros que produzem as capturas ficam em `canvas/scripts/capturas/`.

## 4. Identidade visual

- Paleta da marca: Midnight `#0B1120`, Signal Blue `#2D6BE4`, Sky Blue `#5B8FF9`, Ice `#E8EFFF`, Off-white `#F5F7FA`, Mint `#C8F5E0`.
- Marca: o nome "KusterTech", com "Tech" em Signal Blue. Sem símbolo.
- Três vozes tipográficas: grotesca leve nos títulos (Bricolage Grotesque), serifada em itálico para a decisão de uma pessoa (Newsreader), monoespaçada para o que o sistema faz (IBM Plex Mono). Texto em Instrument Sans.
- Cada produto se distingue pela cor: AgroFlow verde, CRM OS verde-água, Church Manager âmbar. Cada cor tem um tom para traços, um tom escuro para texto sobre claro e um tom claro para texto sobre escuro.
- Aberturas de produto, a seção dos três produtos e os fechos ficam em fundo Midnight; o resto alterna Off-white e Ice. O topo acompanha a cor da abertura.
- O fio (uma linha azul) aparece em pontos específicos: costurando as telas no topo da home, virando reta na tese e no rodapé. Não há uma linha contínua atravessando a página.
- Signal Blue não tem contraste AA em texto pequeno sobre Off-white: usar em títulos, traços e botões com texto branco.

## 5. Produtos

| | AgroFlow | CRM OS | Church Manager |
|---|---|---|---|
| Promessa | Da conversa à carga | Clareza para cada decisão | Da inscrição ao culto |
| Para quem | Distribuidoras e atacados de hortifrúti | Times de venda | Igrejas |
| Repositório | `~/projects/Agroflow - L&T` | `~/projects/CAISv2` | `~/projects/churchmanager` (a Ponte em `apps/ponte`) |
| A caminho | Roça, estoque, entrega assinada | Callbox integrado, marketing e tráfego pago, WhatsApp direto | Escalas, células |

As listas de funções, as telas do modo demonstração e os textos de cada produto estão em `canvas/src/lib/conteudo/produtos.ts`, que é a fonte única.

## 6. Páginas

| Rota | Página | Conteúdo |
|---|---|---|
| `/` | Home | Título e três telas reais; listagem dos produtos (para quem é, o que faz, quatro funções); os nós; a tese com o emaranhado que vira linha; os três produtos em fundo escuro; o que têm em comum; o ciclo do método; como é começar; fecho com mapa, WhatsApp e conversa |
| `/agroflow`, `/crm-os`, `/church-manager` | Produto | Abertura escura com a tela do produto; antes e depois desenhado; modo demonstração; o que ele faz e o que está a caminho; como é começar; pedido de conversa |
| `/metodo` | Método | O ciclo de seis passos, com o que o cliente ganha em cada um; como é começar; WhatsApp e mapa |
| `/mapa` | Mapa da operação | Seção 7 |
| `/privacidade` | Privacidade | Dados coletados pelo mapa e para que servem |

Peças comuns:

- **Modo demonstração:** galeria compacta que cabe na tela (uma tela, setas fora da imagem, miniaturas) e o botão "Abrir demonstração", que leva as mesmas telas para a tela cheia. No AgroFlow a primeira tela é interativa.
- **Antes e depois:** fluxo de cartões com ligações em ângulo reto, no estilo do Archify.
- **Ciclo do método:** ouvir, desenhar, construir, testar, entregar, melhorar, em roda, com "seu produto, melhor a cada volta" no centro.
- **Como é começar:** três degraus que crescem e uma barra "com você em cada passo"; frases: você não precisa de tudo de uma vez, tem sempre alguém te ouvindo, o ajuste entra na hora, o produto cresce com você.

## 7. Mapa da operação

Três passos em forma de frase: tipo de empresa, até três problemas, número de pessoas.

- O desenho ao lado ganha um nó a cada problema marcado e se desfaz numa linha reta no resultado.
- Quem é de um dos três segmentos recebe sempre o produto do segmento; cada problema aparece na mesma linha do que já existe para ele, ou como "a caminho".
- Quem não é de nenhum dos três vê "Dá para construir" e as peças que já existem e entram prontas num projeto novo. Nada de "algo novo" ou "nem todo projeto é aceito".
- O resultado sai de regras, nunca de texto gerado por IA.
- O contato só é pedido depois do resultado. O envio abre o WhatsApp com a frase pronta e registra o contato no servidor; se o registro falhar, o WhatsApp abre do mesmo jeito e a página avisa.
- `?tipo=` preenche o primeiro passo e sai da URL. As respostas ficam salvas no navegador.
- WhatsApp e pedido de conversa ficam visíveis em todos os passos.

## 8. Movimento

- Títulos sobem palavra por palavra; blocos entram em sequência; telas abrem por recorte; a colagem do topo tem paralaxe.
- Animações que contam algo tocam no tempo quando aparecem na tela, não presas ao scroll, para ninguém passar por elas antes de acabarem.
- Abertura com o nome da marca, uma vez por sessão.
- Com `prefers-reduced-motion: reduce`: sem abertura, sem scroll suave, tudo visível e já no estado final.
- Scroll suave só em dispositivos com ponteiro fino.

## 9. Arquitetura e qualidade

| Camada | Escolha |
|---|---|
| Base | Astro, HTML estático |
| Interativo | Componentes React como ilhas: modo demonstração, mapa, fluxos animados, fio |
| Movimento | GSAP e Lenis, num script do layout |
| Transição de página | View Transitions, como melhoria progressiva |
| Conteúdo | Arquivos em `lib/conteudo`; nenhum texto dentro de componente de animação |
| Envio do mapa | Função de servidor que valida, registra e envia e-mail (fase 2) |
| Medição | Estatísticas sem cookies, com eventos do mapa (fase 2) |

Limites de qualidade, medidos em celular:

- LCP até 2,0 s; INP até 200 ms; CLS até 0,05.
- O título e o texto da primeira tela renderizam sem JavaScript.
- Contraste AA; tudo operável por teclado; nenhuma página rola na horizontal a 390 px.
- Cada página com título, descrição, imagem de compartilhamento e dados estruturados; `sitemap.xml`.
- Português no lançamento; estrutura pronta para inglês e espanhol.

## 10. Fases

| Fase | Entrega | Situação |
|---|---|---|
| 0. Canvas e protótipo | Quadro com as pranchas e todas as páginas em alta fidelidade, em `canvas/` | Concluída |
| 1. Site em Astro | As sete páginas em HTML estático com ilhas, busca e limites de qualidade verificados, em `site/` | A fazer |
| 2. Envio e medição | Registro do mapa no servidor, e-mail, eventos | A fazer |
| 3. Lançamento | Hospedagem, domínio, troca do site antigo, inglês e espanhol se entrarem | A fazer |

O site antigo, na raiz do repositório, fica no ar até a fase 3. O `canvas/` continua como ferramenta de validação: o quadro passa a mostrar as páginas do `site/`.

## 11. Pendências com o Paulo

| Pendência | Padrão até a resposta |
|---|---|
| A conexão do CRM OS com o WhatsApp já existe ou está a caminho? | A caminho |
| Citar o Flow.ia pelo nome como a base reutilizável? | Não citar; mostrar só as peças |
| As seis peças da "base pronta" podem ser prometidas como reutilizáveis? | As seis ficam |
| Fotos reais de operação (distribuidora, sala de vendas, igreja) | Sem fotos; só telas |
| O que o suporte automático faz, e por qual canal | "Tem sempre alguém te ouvindo", sem detalhes |
| Church Manager: a licença MIT continua? | Não mencionar |
| Destino dos contatos e ferramenta de agenda | WhatsApp do site atual; "marcar uma conversa" abre o WhatsApp |
| Hospedagem | Cloudflare |
