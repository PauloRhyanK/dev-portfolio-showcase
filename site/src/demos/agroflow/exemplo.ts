import type { Estado } from './maquina';

export const CONVERSA: { de: 'cliente'; tipo: 'texto' | 'audio' | 'foto'; texto: string }[] = [
  { de: 'cliente', tipo: 'texto', texto: 'Bom dia, pedido de amanhã: 12 cx de alface crespa e 8 cx de rúcula' },
  { de: 'cliente', tipo: 'audio', texto: 'manda também dez maços de cebolinha' },
  { de: 'cliente', tipo: 'foto', texto: 'Lista escrita à mão: 5 cx tomate' },
  { de: 'cliente', tipo: 'texto', texto: 'e a couve, aquele de sempre' },
];

export const PEDIDO_INICIAL: Estado = {
  fase: 'conferindo',
  linhas: [
    { produto: 'alface crespa', quantidade: 12, unidade: 'cx', situacao: 'conferido' },
    { produto: 'rúcula', quantidade: 8, unidade: 'cx', situacao: 'conferido' },
    { produto: 'cebolinha', quantidade: 10, unidade: 'mç', situacao: 'conferido' },
    { produto: 'tomate', quantidade: 5, unidade: 'cx', situacao: 'conferido' },
    { produto: 'couve', quantidade: 0, unidade: 'cx', situacao: 'duvida', pergunta: 'Quantas caixas de couve? Na última carga foram 6.' },
  ],
};
