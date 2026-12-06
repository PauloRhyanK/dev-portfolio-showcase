export type IdProduto = 'agroflow' | 'crm-os' | 'church-manager';

export interface Produto {
  id: IdProduto;
  nome: string;
  promessa: string;
  apoio: string;
  no: string;
  /** Cor do fio e de marcas gráficas. */
  cor: string;
  /** Tom mais escuro da mesma cor, com contraste AA para texto e botões sobre o fundo claro. */
  corTexto: string;
  /** Tom claro da mesma cor, para texto sobre o fundo escuro das provas. */
  corClara: string;
  forma: 'rota' | 'etapas' | 'roda';
  cliente: string;
  hoje: string[];
  aCaminho: string[];
  fatos: string[];
}

export const PRODUTOS: Record<IdProduto, Produto> = {
  agroflow: {
    id: 'agroflow',
    nome: 'AgroFlow',
    promessa: 'Da conversa à carga',
    apoio: 'O pedido que chega pelo WhatsApp sai conferido, somado e separado por rota.',
    no: 'O pedido chega por áudio às cinco da manhã. Alguém ouve, anota, digita no sistema e torce para não ter errado a quantidade.',
    cor: '#157A54',
    corTexto: '#0E6243',
    corClara: '#6FD3A4',
    forma: 'rota',
    cliente: 'uma distribuidora de hortifrúti',
    hoje: [
      'Pedidos recebidos pelo WhatsApp em texto, áudio, foto e PDF',
      'Montagem do pedido com IA, para a pessoa conferir',
      'Conferência lado a lado com a conversa',
      'Envio do pedido conferido ao ERP da empresa',
      'Compra somada por produto da carga',
      'Mapa de carregamento',
      'Separação por rota',
    ],
    aCaminho: ['Recolhimento na roça', 'Estoque: o que sobrou e o que faltou', 'Entrega com assinatura'],
    fatos: [
      'Em operação desde novembro de 2026 em uma distribuidora de hortifrúti.',
      '680 pedidos e 9.287 mensagens processadas até o início de dezembro de 2026.',
      'Numa carga medida, a montagem acertou 100% dos itens vindos de PDF e 70% dos vindos de conversa. Por isso a pessoa sempre confere.',
    ],
  },
  'crm-os': {
    id: 'crm-os',
    nome: 'CRM OS',
    promessa: 'Clareza para cada decisão',
    apoio: 'Estratégia, execução e dados do time comercial no mesmo lugar.',
    no: 'Cada vendedor guarda os contatos do seu jeito. Ninguém sabe ao certo qual é o próximo passo de cada cliente, e a meta só aparece no fim do mês.',
    cor: '#0E8A96',
    corTexto: '#0B6B74',
    corClara: '#6FD6DE',
    forma: 'etapas',
    cliente: 'um time comercial',
    hoje: [
      'Ficha completa de cada pessoa, sem duplicados',
      'Oportunidades em funil de 8 etapas',
      'Tarefas com cadência, criadas a cada contato',
      'Reuniões com passagem de quem prospecta para quem vende',
      'Vendas',
      'Acompanhamento de pós-venda',
      'Metas, painel de gestão e TV comercial',
    ],
    aCaminho: [],
    fatos: ['Em operação, com uso real, em um time comercial.'],
  },
  'church-manager': {
    id: 'church-manager',
    nome: 'Church Manager',
    promessa: 'Da inscrição ao culto',
    apoio: 'Eventos, cultos, pregações e finanças da igreja em um só painel.',
    no: 'A inscrição do evento está numa planilha, o roteiro do culto num grupo de mensagens e os slides da pregação ficam para sábado à noite.',
    cor: '#B8791A',
    corTexto: '#805309',
    corClara: '#E8B45A',
    forma: 'roda',
    cliente: 'uma igreja com várias unidades',
    hoje: [
      'Eventos com ingressos, cupons e campos personalizados',
      'Check-in dos inscritos na entrada',
      'Cultos com roteiro, modelos e músicas',
      'Pregações com geração de slides',
      'Financeiro com cobrança pelo Asaas',
      'Conteúdo do site da igreja',
      'Equipe, convites e permissões',
    ],
    aCaminho: ['Escalas', 'Células e grupos'],
    fatos: ['Em operação em uma igreja com várias unidades.'],
  },
};
