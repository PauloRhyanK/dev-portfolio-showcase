export type IdProduto = 'agroflow' | 'crm-os' | 'church-manager';

/** Uma tela real do produto, mostrada no modo demonstração. */
export interface Tela {
  id: string;
  nome: string;
  descricao: string;
  /** Caminho da captura. Sem `src`, a tela é a demonstração interativa. */
  src?: string;
  largura?: number;
  altura?: number;
  /** Telas de funções que ainda não estão prontas levam o aviso. */
  emDesenvolvimento?: boolean;
}

export interface Produto {
  id: IdProduto;
  nome: string;
  promessa: string;
  /** Para quem é, em uma linha. */
  paraQuem: string;
  /** O que faz, em uma frase. */
  descricao: string;
  /** Quatro funções para a listagem. */
  destaques: string[];
  /** O problema que o produto resolve. */
  problema: string;
  /** Quem costuma se reconhecer no produto. */
  perfis: string[];
  /** Cor do fio e de marcas gráficas. */
  cor: string;
  /** Tom mais escuro da mesma cor, com contraste AA para texto e botões sobre o fundo claro. */
  corTexto: string;
  /** Tom claro da mesma cor, para texto sobre o fundo escuro. */
  corClara: string;
  forma: 'rota' | 'etapas' | 'roda';
  /** Funções prontas, em poucas palavras, para a página do produto. */
  funcoes: string[];
  /** As mesmas funções por extenso; é a referência das regras do mapa da operação. */
  hoje: string[];
  aCaminho: string[];
  telas: Tela[];
}

const tela = (produto: IdProduto, id: string, nome: string, descricao: string, largura: number, altura: number, emDesenvolvimento = false): Tela =>
  ({ id, nome, descricao, src: `/telas/${produto}/${id}.webp`, largura, altura, emDesenvolvimento });

/** Captura nova, tirada do produto rodando com dados fictícios (2160 × 1350). */
const foto = (produto: IdProduto, id: string, nome: string, descricao: string): Tela =>
  ({ id, nome, descricao, src: `/telas/${produto}/${id}.jpg`, largura: 2160, altura: 1350 });

export const PRODUTOS: Record<IdProduto, Produto> = {
  agroflow: {
    id: 'agroflow',
    nome: 'AgroFlow',
    promessa: 'Da conversa à carga',
    paraQuem: 'Para distribuidoras e atacados de hortifrúti.',
    descricao: 'Recebe os pedidos que chegam pelo WhatsApp, monta cada um para conferência e entrega a compra e a carga prontas.',
    destaques: ['Pedidos pelo WhatsApp', 'Conferência ao lado da conversa', 'Compra somada por produto', 'Carga separada por rota'],
    problema: 'O pedido chega por áudio de madrugada. Alguém ouve, anota, digita no sistema e torce para não ter errado a quantidade.',
    perfis: ['Distribuidoras de folhagens e hortaliças', 'Atacados de frutas e legumes', 'Operações que recebem pedidos por mensagem todos os dias'],
    cor: '#157A54',
    corTexto: '#0E6243',
    corClara: '#6FD3A4',
    forma: 'rota',
    funcoes: ['Pedidos pelo WhatsApp', 'Áudio, foto e PDF', 'Conferência', 'Envio ao ERP', 'Compra por produto', 'Mapa de carregamento', 'Separação por rota'],
    hoje: [
      'Pedidos recebidos pelo WhatsApp em texto, áudio, foto e PDF',
      'Montagem do pedido com IA, para a pessoa conferir',
      'Conferência lado a lado com a conversa',
      'Envio do pedido conferido ao ERP da empresa',
      'Compra somada por produto da carga',
      'Mapa de carregamento',
      'Separação por rota',
    ],
    aCaminho: ['Roça', 'Estoque', 'Entrega assinada'],
    telas: [
      { id: 'conferir', nome: 'Conferir um pedido', descricao: 'Experimente: a conversa de um lado, o pedido montado do outro. Responda a dúvida e confirme.' },
      tela('agroflow', 'pedidos', 'Pedidos', 'Os pedidos do dia em quadro, da chegada à montagem da carga.', 1892, 912),
      tela('agroflow', 'cargas', 'Cargas', 'A carga de cada caminhão, item por item, pronta para conferir e liberar.', 1897, 912),
      tela('agroflow', 'visao-do-dia', 'Visão do dia', 'O resumo da operação ao abrir o sistema.', 1896, 917, true),
      tela('agroflow', 'suprimentos', 'Suprimentos', 'O que há para vender, por fornecedor e produto.', 1895, 912, true),
      tela('agroflow', 'roteirizacao', 'Roteirização', 'As rotas de entrega no mapa, com as paradas de cada caminhão.', 1897, 915, true),
      tela('agroflow', 'portal-do-cliente', 'Portal do cliente', 'O pedido refeito pelo próprio comprador, no celular.', 1161, 842, true),
    ],
  },
  'crm-os': {
    id: 'crm-os',
    nome: 'CRM OS',
    promessa: 'Clareza para cada decisão',
    paraQuem: 'Para times de venda.',
    descricao: 'Organiza o processo comercial de ponta a ponta, para dar eficiência a quem vende e visão a quem gerencia.',
    destaques: ['Funil por etapas', 'Próxima ação de cada cliente', 'Pós-venda e carteira', 'Metas na TV da sala'],
    problema: 'Cada vendedor guarda os contatos do seu jeito. Ninguém sabe ao certo qual é o próximo passo de cada cliente, e a meta só aparece no fim do mês.',
    perfis: ['Times com quem prospecta e quem vende', 'Gestores que precisam acompanhar metas', 'Operações com mais de uma frente de venda'],
    cor: '#0E8A96',
    corTexto: '#0B6B74',
    corClara: '#6FD6DE',
    forma: 'etapas',
    funcoes: ['Ficha do cliente', 'Funil', 'Tarefas com cadência', 'Passagem para quem vende', 'Vendas', 'Pós-venda', 'Metas e TV'],
    hoje: [
      'Ficha completa de cada pessoa, sem duplicados',
      'Oportunidades em funil de 8 etapas',
      'Tarefas com cadência, criadas a cada contato',
      'Reuniões com passagem de quem prospecta para quem vende',
      'Vendas',
      'Acompanhamento de pós-venda',
      'Metas, painel de gestão e TV comercial',
    ],
    aCaminho: ['Callbox integrado', 'Marketing e tráfego pago', 'WhatsApp direto'],
    telas: [
      foto('crm-os', 'funil', 'Funil', 'As oportunidades por etapa, com valor, origem e a próxima ação de cada uma.'),
      foto('crm-os', 'hoje', 'Hoje', 'O dia de quem vende: a meta, o que pede atenção e a agenda.'),
      foto('crm-os', 'ficha', 'Ficha do cliente', 'Tudo sobre um contato: a próxima ação, as tarefas abertas e o histórico.'),
      foto('crm-os', 'lista', 'Funil em lista', 'As mesmas oportunidades em lista, para filtrar e ordenar.'),
      foto('crm-os', 'conversao', 'Conversão', 'Quanto avança de uma etapa para a outra e onde as oportunidades param.'),
      foto('crm-os', 'tv', 'TV da sala de vendas', 'A campanha do mês na parede: meta, ritmo, equipes e últimas vendas.'),
    ],
  },
  'church-manager': {
    id: 'church-manager',
    nome: 'Church Manager',
    promessa: 'Da inscrição ao culto',
    paraQuem: 'Para igrejas.',
    descricao: 'Reúne eventos, cultos, pregações e finanças em um só painel, e leva o roteiro até o culto ao vivo.',
    destaques: ['Eventos e ingressos', 'Check-in na entrada', 'Roteiro do culto e músicas', 'Ponte para o culto ao vivo'],
    problema: 'A inscrição do evento está numa planilha, o roteiro do culto num grupo de mensagens e os slides da pregação ficam para sábado à noite.',
    perfis: ['Igrejas com eventos e inscrições', 'Equipes de secretaria e financeiro', 'Ministérios que organizam cultos toda semana'],
    cor: '#B8791A',
    corTexto: '#805309',
    corClara: '#E8B45A',
    forma: 'roda',
    funcoes: ['Eventos', 'Ingressos e cupons', 'Check-in', 'Roteiro do culto', 'Músicas', 'Slides da pregação', 'Ponte do Culto', 'Financeiro', 'Site da igreja'],
    hoje: [
      'Eventos com ingressos, cupons e campos personalizados',
      'Check-in dos inscritos na entrada',
      'Cultos com roteiro, modelos e músicas',
      'Pregações com geração de slides',
      'Ponte do Culto: transmissão, telão e luz do culto ao vivo em um painel',
      'Financeiro com cobrança pelo Asaas',
      'Conteúdo do site da igreja',
      'Equipe, convites e permissões',
    ],
    aCaminho: ['Escalas', 'Células'],
    telas: [
      foto('church-manager', 'visao-geral', 'Visão geral', 'Eventos, receita e inscrições da igreja em uma tela.'),
      foto('church-manager', 'eventos', 'Eventos', 'Todos os eventos, com data, local e situação.'),
      foto('church-manager', 'ingressos', 'Ingressos', 'Os tipos de ingresso de um evento, com preço, quantidade e vendidos.'),
      foto('church-manager', 'checkin', 'Check-in', 'A entrada do evento: buscar o inscrito ou ler o código e dar entrada.'),
      foto('church-manager', 'calendario', 'Calendário de cultos', 'Os cultos do mês, cada um com o seu roteiro.'),
      foto('church-manager', 'roteiro', 'Roteiro do culto', 'O culto momento a momento, com horários e as músicas na ordem.'),
      foto('church-manager', 'musicas', 'Músicas', 'O repertório da igreja, pronto para entrar nos roteiros.'),
      foto('church-manager', 'ponte-ao-vivo', 'Ponte: culto ao vivo', 'O painel de quem opera o culto: momentos, transmissão, telão e luz no mesmo lugar.'),
      foto('church-manager', 'ponte-estudio-de-luz', 'Ponte: estúdio de luz', 'Onde se montam as cenas de luz do culto, sem mexer na igreja enquanto testa.'),
    ],
  },
};
