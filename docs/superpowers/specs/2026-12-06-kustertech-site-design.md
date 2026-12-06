# KusterTech — Reconstrução do site: especificação de design

Data: 2026-12-06 · Situação: aguardando revisão do Paulo · Substitui por inteiro o site atual deste repositório.

Esta especificação cobre o site todo. Cada fase da seção 11 recebe seu próprio plano de implementação.

## 1. Objetivo

Reconstruir kustertech.com para que funcione como canal de aquisição, vitrine dos três produtos e prova da capacidade da empresa. O visitante deve concluir sozinho: "se construíram isto para si, imagina o que fariam pelo meu negócio".

Critérios de sucesso:

- A home conta uma história única e leva a um dos três produtos ou ao mapa da operação.
- Cada página de produto funciona como landing comercial independente.
- Nenhuma afirmação do site contradiz o que existe nos produtos (seção 4).
- O site cumpre os limites de qualidade da seção 9.

## 2. Decisões aprovadas

| # | Decisão | Escolha |
|---|---|---|
| 1 | Posicionamento | Casa de inovação e produtos digitais. Não é fábrica de software nem consultoria. |
| 2 | O que o site vende | Os três produtos em primeiro plano, mais uma porta seletiva para construir algo novo, tratada como origem de futuros produtos. |
| 3 | Situação dos produtos | Levantada nos repositórios (seção 4). |
| 4 | Como apresentar os produtos | "Em operação real, abrindo para novos clientes, com implantação acompanhada." Sem tabela de preço e sem "contrate agora". |
| 5 | Leitor da home | Dono ou gestor não técnico de uma operação complexa. Atalhos para os produtos sempre visíveis. |
| 6 | Método e IA | Instrumento visível: em cada etapa, quem decide (pessoa) e quem executa e confere (motor). O motor faz desenvolvimento e suporte automático. |
| 7 | Conversão | Mapa da operação, com WhatsApp e agenda sempre ao lado. Chat com agente de IA descartado. |
| 8 | Identidade visual | Sistema novo. Assinaturas tipográficas, cor e comportamento do fio por produto. Sem símbolos ilustrados. |
| 9 | Direção criativa | "O Fio" como espinha; demonstrações em que se mexe nas páginas de produto; frase com lacunas no mapa. |

Posicionamento, nas palavras do Paulo:

- Frase: "Criamos produtos extraordinários para que pessoas e empresas possam realizar mais, naturalmente."
- Essência: "Potencial com naturalidade." Poder sem complexidade, estrutura sem rigidez, sofisticação sem excessos, crescimento sem perda de controle, inovação com propósito.
- Comercial: premium acessível. Experiência: leveza, fluidez, elegância, naturalidade.

Consequências para o texto:

- "Extraordinário" e adjetivos equivalentes não aparecem no site; a qualidade é demonstrada.
- O movimento deve parecer inevitável, não exibido.

## 3. Conceito: O Fio

Uma única linha atravessa o site. Começa como o emaranhado de uma operação real e se desfaz, conforme o scroll, até virar a estrutura das interfaces dos produtos. É o único ornamento do site, o indicador de progresso e o elo entre três produtos de setores sem relação.

Regras do fio:

- O conteúdo vem antes do fio. Todo texto está no HTML desde o carregamento; o fio anima por cima e nunca esconde conteúdo à espera do scroll.
- Com `prefers-reduced-motion: reduce`, o fio aparece já organizado, com o mesmo conteúdo.
- No celular, o fio corre na vertical pela margem; telas de produto ocupam a largura toda.

## 4. Fatos dos produtos (levantados em 2026-12-06)

O site só pode afirmar o que está nesta seção ou o que o Paulo confirmar depois.

### AgroFlow — repositório `~/projects/Agroflow - L&T`

- Em produção desde 2026-11-09, em um cliente (distribuidora de hortifrúti). Um servidor, uma empresa.
- Existe: pedidos recebidos pelo WhatsApp (texto, áudio, foto, PDF), montagem do pedido com IA, conferência lado a lado com a conversa, envio ao ERP do cliente, compra por produto, mapa de carregamento, separação por rota.
- IA real: uma chamada de modelo por conversa, com regras em código. Não é multiagente.
- Só protótipo: roça, estoque, entrega com assinatura, temperatura, carga em 3D.
- Números (proposta de 2026-12-05): 680 pedidos, 9.287 mensagens, 577 pedidos gravados no ERP; 70% de acerto em itens de WhatsApp e 100% em PDF numa carga medida. Ganho de tempo é hipótese, não publicar.
- Sem menção a edital FAPES nos repositórios.

### CRM OS — repositório `~/projects/CAIS` (a confirmar)

- O nome "CRM OS" não aparece em nenhum repositório. O candidato é o "CAIS OS — Sistema operacional comercial".
- Em produção, com uso e dados reais, em um cliente. Sistema de cliente único.
- Existe: ficha 360° de pessoas com deduplicação, oportunidades em funil de 8 etapas, tarefas com cadência, reuniões (passagem de SDR para vendedor), vendas, pós-venda, metas, painel de gestão, TV comercial, importação em lote, agenda.
- Não existe: nenhum recurso de IA.
- Marca e cores pertencem ao cliente e não entram no site.
- Sem resultados documentados.

### Church Manager — repositório `~/projects/churchmanager`

- Em produção em uma igreja com várias unidades. Arquitetura multi-tenant.
- Existe: eventos com ingressos, cupons e campos personalizados; check-in; cultos com roteiro, modelos e músicas; pregações com geração de slides; financeiro com cobrança pelo Asaas; conteúdo do site da igreja; equipe, convites e permissões.
- "Em breve" no próprio sistema: Escalas, Células.
- Licença MIT. Sem logo. Sem resultados documentados.

### Motor (repositório `~/projects/Kustertech-flow`)

- Central de Operações e "Fábrica de agentes": equipes de agentes planejam, constroem, revisam e integram, com etapas de aprovação humana.
- O Paulo informou que o motor também faz suporte automático. Os detalhes do suporte ainda não foram levantados.

## 5. Estrutura do site

| Rota | Página | Função |
|---|---|---|
| `/` | Home | História do fio; leva aos produtos e ao mapa |
| `/agroflow` | AgroFlow | Landing independente |
| `/crm-os` | CRM OS | Landing independente (rota sujeita à confirmação do nome) |
| `/church-manager` | Church Manager | Landing independente |
| `/metodo` | Método | Aprofundamento opcional: as dez etapas e o motor |
| `/mapa` | Mapa da operação | Conversão; também abre como camada a partir de qualquer página |
| `/privacidade` | Privacidade | Uso dos dados coletados pelo mapa |

Fora do escopo: blog, página "sobre" separada, página de serviços, área logada.

Navegação fixa: os três produtos, Método e o botão do mapa. WhatsApp e agenda acompanham o mapa em todos os pontos de conversão.

## 6. Home

Título recomendado: "O complexo, naturalmente simples." "Realize mais, naturalmente." fica para o fechamento.

| # | Trecho | Conteúdo | O fio | Intenção |
|---|---|---|---|---|
| 1 | O emaranhado | Título, linha de apoio, atalhos para os produtos | Embolado atrás do título | Despertar interesse |
| 2 | Os nós | Quatro nós com nome, na voz do dono | Nós destacados | Identificação |
| 3 | O primeiro fio | A tese em uma frase | Começa a se endireitar | Posicionamento |
| 4 | Três provas | Uma tela inteira por produto, com uma interação real | Muda de cor e desenha a interface | Capacidade |
| 5 | Em operação | Três fatos por produto, sem adjetivos | Vira linha do tempo | Confiança |
| 6 | Como nasce | Cinco pontos de decisão: entender, definir, construir, validar, evoluir | Passa por pontos de decisão | Diferenciais |
| 7 | Depois da entrega | Quem atende, como evolui, como é a implantação | Continua além do lançamento | Objeções |
| 8 | O seu fio | Mapa da operação, WhatsApp, agenda, assinatura do fundador | Chega solto ao visitante | Contato |

Interações do trecho 4, com dados de exemplo marcados como exemplo:

- AgroFlow: uma conversa de WhatsApp vira um pedido conferido.
- CRM OS: arrastar uma oportunidade para a etapa seguinte.
- Church Manager: fazer o check-in de um inscrito.

Passagem para o produto: a cor do produto toma a tela e a página dele continua de onde o fio parou.

## 7. Páginas de produto

Esqueleto comum:

1. Promessa e selo "em operação, abrindo para novos clientes".
2. O nó do segmento.
3. Demonstração em que o visitante executa a tarefa principal.
4. "Hoje" e "a caminho", em listas separadas.
5. Implantação acompanhada.
6. Fatos.
7. Pedido de conversa, com o mapa aberto no segmento.

As demonstrações são réplicas leves feitas para o site, com dados de exemplo. Não embutem os sistemas reais.

| Produto | Promessa | Forma | Demonstração |
|---|---|---|---|
| AgroFlow | "Da conversa à carga" | O caminho de uma carga; o fio é a rota | Conferir um pedido ao lado da conversa, resolver uma dúvida com a pergunta redigida, confirmar e enviar; em seguida, compra por produto e mapa de carregamento |
| CRM OS | "Clareza para cada decisão" | Uma oportunidade do primeiro contato à venda; o fio avança em etapas | Arrastar pelo funil; registrar um contato cria a próxima tarefa; passagem com histórico; meta na TV |
| Church Manager | "Da inscrição ao culto" | A semana de uma igreja; o fio fecha uma roda | Abrir um evento com ingressos, fazer check-in, montar um roteiro arrastando músicas; slides da pregação |

"Hoje" e "a caminho" de cada página seguem a seção 4. AgroFlow publica os dois percentuais de acerto (70% e 100%).

## 8. Mapa da operação

Passos, em forma de frase com lacunas:

| Passo | Frase | Opções |
|---|---|---|
| 1 | "Minha empresa é ___" | Distribuidora ou atacado de alimentos; time comercial; igreja; outra (campo curto) |
| 2 | "O que mais trava é ___" | Até três nós, de uma lista que depende do passo 1 |
| 3 | "Na operação, somos ___ pessoas" | Até 5; 6 a 20; 21 a 50; mais de 50 |

A cada lacuna, o emaranhado ao lado ganha os nós escolhidos. No fim, ele se organiza.

Resultado, montado por uma tabela de regras (sem texto gerado por IA):

- O retrato: a frase completa e os nós em ordem.
- O caminho: um dos três produtos, ou a porta seletiva.
- Por nó: a função existente que o resolve, ou a declaração de que ainda não existe.

Porta seletiva: informa que não há produto pronto, que o próximo passo é uma conversa de 30 minutos e que nem todo projeto é aceito.

Envio:

- Contato pedido só depois do resultado: nome e WhatsApp ou e-mail.
- Abre o WhatsApp com o retrato na mensagem; quem escolhe e-mail recebe cópia.
- O retrato é registrado no servidor no momento do envio.
- Linha de consentimento com link para `/privacidade`.
- O mapa fica salvo no navegador para uma próxima visita.

Erros: se o registro no servidor falhar, o WhatsApp abre do mesmo jeito e a página avisa que o envio depende da mensagem. Se o navegador bloquear o armazenamento local, o mapa funciona sem retomar.

Eventos medidos: início, cada passo, conclusão, envio, canal, nós escolhidos, caminho indicado.

## 9. Sistema visual e tom

- Um só tema, claro. Fundo mineral levemente esverdeado; tinta verde quase preta.
- Títulos em grotesca de desenho expressivo, peso leve em corpo grande. Texto em sem serifa neutra, numerais tabulares. Fontes hospedadas no próprio site.
- Sem gradientes, sombras decorativas ou ícones ilustrados. Sem roxo.

| Produto | Cor | Comportamento do fio |
|---|---|---|
| KusterTech | Tinta | Emaranhado que se organiza |
| AgroFlow | Verde de folha | Rota com paradas |
| CRM OS | Azul profundo | Etapas em degraus |
| Church Manager | Âmbar | Roda que se fecha |

O nome de cada produto usa a fonte dos títulos, com o fio no desenho da palavra. Fontes e valores exatos de cor são definidos na fase 0.

Tom: frases curtas, segunda pessoa, vocabulário do dono. "IA" só nos trechos de método e suporte. Não afirmar número de pessoas da equipe.

## 10. Arquitetura e qualidade

| Camada | Escolha |
|---|---|
| Base | Astro, HTML estático |
| Interativo | Componentes React como ilhas (demonstrações e mapa) |
| Fio | Vetor animado com GSAP e ScrollTrigger; sem WebGL |
| Scroll suave | Lenis, só em dispositivos sem toque e sem movimento reduzido |
| Transição de página | View Transitions, como melhoria progressiva |
| Conteúdo | Coleções em arquivos: produtos, fatos, regras do mapa, textos por idioma |
| Envio do mapa | Função de servidor que valida, registra e envia e-mail |
| Medição | Estatísticas sem cookies, com eventos próprios |

Unidades e limites:

- `fio`: recebe o progresso do scroll e a forma-alvo de cada trecho; não conhece conteúdo.
- `demonstrações`: uma por produto, independentes entre si, alimentadas por dados de exemplo em arquivo.
- `mapa`: a lógica de regras é uma função pura (respostas → resultado), separada da interface.
- `conteúdo`: nenhum texto ou fato fica dentro de componente de animação.

Limites de qualidade, medidos em celular:

- LCP até 2,0 s; INP até 200 ms; CLS até 0,05.
- O título e o texto da primeira tela renderizam sem JavaScript.
- Contraste AA; tudo operável por teclado; demonstrações com alternativa em texto.
- Cada página com título, descrição, imagem de compartilhamento, dados estruturados; `sitemap.xml`.
- Português no lançamento; rotas e conteúdo preparados para inglês e espanhol.

Testes:

- Unitários: regras do mapa (toda combinação leva a um caminho válido e só cita funções da seção 4).
- No navegador: mapa do início ao envio, cada demonstração, navegação home ↔ produtos, em larguras de computador e de celular; os mesmos fluxos com movimento reduzido e só com teclado.
- Automáticos a cada alteração: acessibilidade e orçamento de desempenho, reprovando acima dos limites.

## 11. Fases

| Fase | Entrega |
|---|---|
| 0. Canvas e protótipo | Mapa do site, seções, estados, roteiro das animações, versões de computador e celular; protótipos do fio, de uma demonstração e do mapa |
| 1. Fundação e home | Projeto novo, sistema visual, o fio, os oito trechos |
| 2. Mapa da operação | Passos, regras, envio, medição |
| 3. Páginas de produto | Uma por vez, começando pelo AgroFlow |
| 4. Método, privacidade, lançamento | Páginas restantes, verificações finais, troca do site antigo |

O site antigo permanece no ar até a fase 4; o novo cresce em endereço de pré-visualização.

## 12. Pendências com o Paulo

Nenhuma trava a fase 0. Cada uma indica o que fica em valor padrão até a resposta.

| Pendência | Padrão até a resposta |
|---|---|
| "CRM OS" é o sistema do repositório `CAIS`? Qual o nome comercial? | Tratar como tal, sem marca do cliente |
| Autorização para citar os três clientes | Descrições anônimas |
| Tamanho da equipe | Não afirmar |
| O que o suporte automático faz, onde está em uso, por qual canal | Descrever só "suporte pelo mesmo motor", sem detalhes |
| Church Manager: licença MIT continua? Integração com transmissão e projeção faz parte do produto? | Não mencionar nenhuma das duas |
| AgroFlow: existe edital FAPES? | Não mencionar |
| Origem atual dos clientes | Sem efeito no desenho |
| Destino dos contatos, número de WhatsApp comercial, ferramenta de agenda | E-mail e WhatsApp do site atual |
| Hospedagem | Cloudflare, como no site de referência |
| Lista de nós por segmento | Primeira versão proposta a partir dos repositórios, para revisão |

## 13. Referências

- Direções criativas com esboços: https://claude.ai/artifact/PDyPFmJL4T7rRGUrn8C2Be
- Referência de animação do Paulo: https://pastorevandromenezes.com.br/ (Astro, transições nativas, Lenis, contenção editorial).
- Princípios aproveitados: um gesto único sustentado (Lando Norris, Site do Ano 2025 na Awwwards); a interface real como direção de arte (Linear); mostrar o mundo que o software controla (Terminal Industries); explicar um sistema por exemplos manipuláveis (Dropbox Brand).
- A pesquisa não encontrou site premiado com diagnóstico interativo; o mapa da operação é uma aposta, por isso tem caminho direto ao lado e é medido desde o primeiro dia.
