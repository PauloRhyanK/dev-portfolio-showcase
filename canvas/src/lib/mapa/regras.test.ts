import { PRODUTOS, type IdProduto } from '../conteudo/produtos';
import { NOS, type Tipo } from './nos';
import { RespostasInvalidas, avaliar, mensagemWhatsApp } from './regras';

const TIPOS: Tipo[] = ['agro', 'crm', 'church', 'outra'];
const PRODUTO: Record<string, string> = { agro: 'agroflow', crm: 'crm-os', church: 'church-manager' };

function combinacoes(ids: string[], min: number, max: number): string[][] {
  const saida: string[][] = [];
  const passo = (inicio: number, atual: string[]) => {
    if (atual.length >= min) saida.push(atual);
    if (atual.length === max) return;
    for (let i = inicio; i < ids.length; i++) passo(i + 1, [...atual, ids[i]]);
  };
  passo(0, []);
  return saida;
}

test('toda combinação válida de um a três nós devolve resultado coerente', () => {
  for (const tipo of TIPOS) for (const nos of combinacoes(NOS[tipo].map(n => n.id), 1, 3)) {
    const r = avaliar({ tipo, nos, tamanho: '6a20' });
    expect(r.linhas.map(l => l.id)).toEqual(nos);
    expect(r.caminho).toBe(tipo !== 'outra' ? PRODUTO[tipo] : 'porta');
    for (const l of r.linhas) expect(Boolean(l.funcao)).toBe(l.situacao === 'existe');
  }
});
test('toda função citada se apoia em um item da lista "hoje" do produto', () => {
  for (const tipo of ['agro', 'crm', 'church'] as const) for (const no of NOS[tipo].filter(n => n.situacao === 'existe'))
    expect(PRODUTOS[PRODUTO[tipo] as IdProduto].hoje).toContain(no.hoje);
});
test('a frase usa os rótulos', () => {
  expect(avaliar({ tipo: 'church', nos: ['checkin'], tamanho: 'ate5' }).frase)
    .toBe('Minha empresa é uma igreja, o que mais trava é a entrada dos eventos vira fila, e na operação somos até 5 pessoas.');
});
test('rejeita zero nós, quatro nós, nó repetido e nó de outro tipo', () => {
  for (const nos of [[], ['compra', 'estoque', 'entrega', 'digitacao'], ['compra', 'compra'], ['checkin']])
    expect(() => avaliar({ tipo: 'agro', nos, tamanho: 'ate5' })).toThrow(RespostasInvalidas);
});
test.each(['', '   ', undefined])('"outra" sem descrição (%j) usa "outra coisa"', d => {
  expect(avaliar({ tipo: 'outra', outraDescricao: d, nos: ['papel'], tamanho: 'ate5' }).frase).toContain('Minha empresa é outra coisa,');
});
test('"outra" com descrição longa é cortada em 80 caracteres e sem quebras de linha', () => {
  const r = avaliar({ tipo: 'outra', outraDescricao: 'a'.repeat(200) + '\n<b>x</b>', nos: ['papel'], tamanho: 'ate5' });
  expect(r.frase).toContain('Minha empresa é ' + 'a'.repeat(80) + ',');
  expect(r.frase).not.toContain('\n');
});
test('mensagem de WhatsApp traz nome, frase e caminho', () => {
  const m = mensagemWhatsApp(avaliar({ tipo: 'agro', nos: ['compra'], tamanho: '21a50' }), '  Ana  ');
  expect(m.startsWith('Olá, sou Ana.')).toBe(true);
  expect(m).toContain('somar o que comprar leva horas');
  expect(m).toContain('AgroFlow');
});
test('mensagem sem nome começa com "Olá."', () => {
  expect(mensagemWhatsApp(avaliar({ tipo: 'agro', nos: ['compra'], tamanho: '21a50' }), '   ').startsWith('Olá. Minha empresa')).toBe(true);
});
test('mensagem para a porta seletiva não cita produto', () => {
  const m = mensagemWhatsApp(avaliar({ tipo: 'outra', nos: ['papel'], tamanho: 'ate5' }), 'Ana');
  for (const nome of ['AgroFlow', 'CRM OS', 'Church Manager']) expect(m).not.toContain(nome);
});

test('quem é do segmento recebe o produto mesmo marcando só o que ainda está a caminho', () => {
  const r = avaliar({ tipo: 'agro', nos: ['estoque', 'entrega'], tamanho: 'ate5' });
  expect(r.caminho).toBe('agroflow');
  expect(r.linhas.every(l => l.situacao === 'a-caminho')).toBe(true);
});
