export interface Secao { id: string; titulo: string; intencao: string; resumo: string }
export interface Pagina { id: string; rota: string; titulo: string; funcao: string; secoes: Secao[] }

const ESQUELETO_PRODUTO: Secao[] = [
  { id: 'promessa', titulo: 'Promessa', intencao: 'Despertar interesse', resumo: 'O nome, a promessa, para quem é e uma tela real do produto.' },
  { id: 'no', titulo: 'O problema', intencao: 'Gerar identificação', resumo: 'O que trava a operação antes do produto.' },
  { id: 'demonstracao', titulo: 'Modo demonstração', intencao: 'Demonstrar capacidade', resumo: 'As telas reais do produto, navegáveis, com dados de exemplo.' },
  { id: 'hoje-e-a-caminho', titulo: 'Funções', intencao: 'Construir confiança', resumo: 'O que existe e o que vem depois, em listas separadas.' },
  { id: 'para-quem', titulo: 'Para quem é', intencao: 'Gerar identificação', resumo: 'Quem costuma se reconhecer no produto.' },
  { id: 'implantacao', titulo: 'Implantação acompanhada', intencao: 'Reduzir objeções', resumo: 'Como é entrar, quem atende, como evolui.' },
  { id: 'conversa', titulo: 'Pedido de conversa', intencao: 'Estimular o contato', resumo: 'O mapa da operação, já aberto no segmento certo.' },
];

export const PAGINAS: Pagina[] = [
  {
    id: 'home', rota: '/', titulo: 'Home', funcao: 'Conta a história do fio e leva aos produtos e ao mapa.',
    secoes: [
      { id: 'emaranhado', titulo: 'O topo', intencao: 'Despertar interesse', resumo: 'Título, três telas reais ligadas pelo fio e a listagem dos três produtos.' },
      { id: 'nos', titulo: 'Os nós', intencao: 'Gerar identificação', resumo: 'Quatro situações que travam uma operação.' },
      { id: 'primeiro-fio', titulo: 'O primeiro fio', intencao: 'Comunicar o posicionamento', resumo: 'A tese em uma frase. A linha começa a se endireitar.' },
      { id: 'tres-provas', titulo: 'Três produtos', intencao: 'Demonstrar capacidade', resumo: 'Cada produto com uma tela real, para quem é e o que faz.' },
      { id: 'em-comum', titulo: 'Em comum', intencao: 'Comunicar diferenciais', resumo: 'O que os três produtos têm em comum.' },
      { id: 'como-nasce', titulo: 'Como nasce', intencao: 'Comunicar diferenciais', resumo: 'Cinco pontos de decisão: quem decide e quem executa.' },
      { id: 'depois-da-entrega', titulo: 'Depois da entrega', intencao: 'Reduzir objeções', resumo: 'Quem atende, como evolui, como é a implantação.' },
      { id: 'seu-fio', titulo: 'O seu fio', intencao: 'Estimular o contato', resumo: 'Mapa da operação, WhatsApp, agenda e a assinatura do fundador.' },
    ],
  },
  { id: 'agroflow', rota: '/agroflow', titulo: 'AgroFlow', funcao: 'Landing independente para distribuidoras e atacados de alimentos.', secoes: ESQUELETO_PRODUTO },
  { id: 'crm-os', rota: '/crm-os', titulo: 'CRM OS', funcao: 'Landing independente para times de venda.', secoes: ESQUELETO_PRODUTO },
  { id: 'church-manager', rota: '/church-manager', titulo: 'Church Manager', funcao: 'Landing independente para igrejas.', secoes: ESQUELETO_PRODUTO },
  {
    id: 'metodo', rota: '/metodo', titulo: 'Método', funcao: 'Aprofundamento opcional: como um problema vira produto.',
    secoes: [
      { id: 'tese', titulo: 'Como um problema vira produto', intencao: 'Comunicar diferenciais', resumo: 'A ideia em uma frase.' },
      { id: 'etapas', titulo: 'As dez etapas', intencao: 'Construir confiança', resumo: 'Em cada etapa, quem decide e quem executa.' },
      { id: 'depois', titulo: 'Depois da entrega', intencao: 'Reduzir objeções', resumo: 'Evolução e suporte pelo mesmo motor.' },
    ],
  },
  {
    id: 'mapa', rota: '/mapa', titulo: 'Mapa da operação', funcao: 'A conversão: três lacunas, um retrato e um caminho.',
    secoes: [
      { id: 'passos', titulo: 'Os três passos', intencao: 'Gerar identificação', resumo: 'Tipo de empresa, nós e tamanho.' },
      { id: 'resultado', titulo: 'O resultado', intencao: 'Demonstrar capacidade', resumo: 'Retrato, caminho indicado e o que existe para cada nó.' },
      { id: 'envio', titulo: 'O envio', intencao: 'Estimular o contato', resumo: 'Contato pedido só no fim; WhatsApp com o retrato escrito.' },
    ],
  },
  {
    id: 'privacidade', rota: '/privacidade', titulo: 'Privacidade', funcao: 'Explica o uso dos dados coletados pelo mapa.',
    secoes: [{ id: 'dados', titulo: 'Dados coletados', intencao: 'Construir confiança', resumo: 'O que é guardado, para quê e por quanto tempo.' }],
  },
];
