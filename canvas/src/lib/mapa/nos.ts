export type Tipo = 'agro' | 'crm' | 'church' | 'outra';
export type Tamanho = 'ate5' | '6a20' | '21a50' | 'mais50';

export interface No {
  id: string;
  rotulo: string;
  situacao: 'existe' | 'a-caminho' | 'sem-produto';
  /** O que o produto faz hoje para este nó. Só quando `situacao` é 'existe'. */
  funcao?: string;
  /** Texto exato do item de PRODUTOS[produto].hoje em que a função se apoia. */
  hoje?: string;
}

export const ROTULO_TIPO: Record<Tipo, string> = {
  agro: 'uma distribuidora ou atacado de alimentos',
  crm: 'um time comercial',
  church: 'uma igreja',
  outra: 'outra coisa',
};

export const ROTULO_TAMANHO: Record<Tamanho, string> = {
  ate5: 'até 5',
  '6a20': 'de 6 a 20',
  '21a50': 'de 21 a 50',
  mais50: 'mais de 50',
};

export const NOS: Record<Tipo, No[]> = {
  agro: [
    { id: 'pedidos-whatsapp', rotulo: 'Os pedidos chegam por WhatsApp, áudio e foto', situacao: 'existe', funcao: 'Pedidos trazidos do WhatsApp e montados para conferência', hoje: 'Pedidos recebidos pelo WhatsApp em texto, áudio, foto e PDF' },
    { id: 'digitacao', rotulo: 'Alguém digita tudo de novo no sistema', situacao: 'existe', funcao: 'Pedido conferido enviado ao ERP', hoje: 'Envio do pedido conferido ao ERP da empresa' },
    { id: 'compra', rotulo: 'Somar o que comprar leva horas', situacao: 'existe', funcao: 'Compra por produto da carga', hoje: 'Compra somada por produto da carga' },
    { id: 'carregamento', rotulo: 'Montar a carga e separar por rota é no papel', situacao: 'existe', funcao: 'Mapa de carregamento e separação por rota', hoje: 'Mapa de carregamento' },
    { id: 'estoque', rotulo: 'Não sei o que sobrou e o que faltou', situacao: 'a-caminho' },
    { id: 'entrega', rotulo: 'Não tenho comprovante da entrega', situacao: 'a-caminho' },
  ],
  crm: [
    { id: 'contatos', rotulo: 'Os contatos estão espalhados em planilhas e celulares', situacao: 'existe', funcao: 'Ficha completa de cada pessoa, sem duplicados', hoje: 'Ficha completa de cada pessoa, sem duplicados' },
    { id: 'proximo-passo', rotulo: 'Ninguém sabe o próximo passo de cada cliente', situacao: 'existe', funcao: 'Funil de 8 etapas com tarefas de cadência', hoje: 'Oportunidades em funil de 8 etapas' },
    { id: 'passagem', rotulo: 'A passagem de quem prospecta para quem vende perde informação', situacao: 'existe', funcao: 'Reuniões com passagem e histórico', hoje: 'Reuniões com passagem de quem prospecta para quem vende' },
    { id: 'metas', rotulo: 'Só descubro no fim do mês se a meta foi batida', situacao: 'existe', funcao: 'Metas, painel de gestão e TV comercial', hoje: 'Metas, painel de gestão e TV comercial' },
    { id: 'pos-venda', rotulo: 'Depois da venda o cliente some', situacao: 'existe', funcao: 'Acompanhamento de pós-venda', hoje: 'Acompanhamento de pós-venda' },
    { id: 'conversas', rotulo: 'As conversas de WhatsApp ficam fora do sistema', situacao: 'sem-produto' },
  ],
  church: [
    { id: 'inscricoes', rotulo: 'Inscrições e pagamentos de eventos são em planilha', situacao: 'existe', funcao: 'Eventos com ingressos, cupons e cobrança', hoje: 'Eventos com ingressos, cupons e campos personalizados' },
    { id: 'checkin', rotulo: 'A entrada dos eventos vira fila', situacao: 'existe', funcao: 'Check-in dos inscritos', hoje: 'Check-in dos inscritos na entrada' },
    { id: 'culto', rotulo: 'O roteiro do culto e as músicas ficam em mensagens', situacao: 'existe', funcao: 'Cultos com roteiro, modelos e músicas', hoje: 'Cultos com roteiro, modelos e músicas' },
    { id: 'slides', rotulo: 'Montar os slides da pregação toma a semana', situacao: 'existe', funcao: 'Pregações com geração de slides', hoje: 'Pregações com geração de slides' },
    { id: 'financeiro', rotulo: 'Contribuições e cobranças são controladas à mão', situacao: 'existe', funcao: 'Financeiro com cobrança pelo Asaas', hoje: 'Financeiro com cobrança pelo Asaas' },
    { id: 'escalas', rotulo: 'As escalas de voluntários são no grupo', situacao: 'a-caminho' },
  ],
  outra: [
    { id: 'sistemas', rotulo: 'Tenho sistemas que não conversam', situacao: 'sem-produto' },
    { id: 'planilhas', rotulo: 'A operação vive em planilhas', situacao: 'sem-produto' },
    { id: 'whatsapp', rotulo: 'Tudo acontece no WhatsApp', situacao: 'sem-produto' },
    { id: 'papel', rotulo: 'Ainda depende de papel', situacao: 'sem-produto' },
    { id: 'pessoa-chave', rotulo: 'Só uma pessoa sabe como funciona', situacao: 'sem-produto' },
  ],
};
