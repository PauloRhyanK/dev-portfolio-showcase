import { PRODUTOS, type IdProduto } from '../conteudo/produtos';
import { NOS, ROTULO_TAMANHO, ROTULO_TIPO, type No, type Tamanho, type Tipo } from './nos';

export interface Respostas { tipo: Tipo; outraDescricao?: string; nos: string[]; tamanho: Tamanho }
export interface Resultado { caminho: IdProduto | 'porta'; frase: string; linhas: No[] }

export class RespostasInvalidas extends Error {}

export const PRODUTO_DO_TIPO: Record<Exclude<Tipo, 'outra'>, IdProduto> = { agro: 'agroflow', crm: 'crm-os', church: 'church-manager' };

const minuscula = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

function descricaoDaEmpresa(r: Respostas): string {
  if (r.tipo !== 'outra') return ROTULO_TIPO[r.tipo];
  const limpa = (r.outraDescricao ?? '').replace(/\s+/g, ' ').trim().slice(0, 80).trim();
  return limpa || ROTULO_TIPO.outra;
}

export function avaliar(r: Respostas): Resultado {
  const disponiveis = NOS[r.tipo];
  if (!disponiveis || !ROTULO_TAMANHO[r.tamanho]) throw new RespostasInvalidas('Tipo ou tamanho desconhecido.');
  if (r.nos.length < 1 || r.nos.length > 3) throw new RespostasInvalidas('Escolha de um a três nós.');
  if (new Set(r.nos).size !== r.nos.length) throw new RespostasInvalidas('Nó repetido.');
  const linhas = r.nos.map(id => {
    const no = disponiveis.find(n => n.id === id);
    if (!no) throw new RespostasInvalidas(`O nó "${id}" não pertence a este tipo de empresa.`);
    return no;
  });
  // Quem é de um dos três segmentos recebe sempre o produto do segmento; o que ainda falta aparece como "a caminho".
  const caminho = r.tipo !== 'outra' ? PRODUTO_DO_TIPO[r.tipo] : 'porta';
  const frase = `Minha empresa é ${descricaoDaEmpresa(r)}, o que mais trava é ${linhas.map(l => minuscula(l.rotulo)).join('; ')}, e na operação somos ${ROTULO_TAMANHO[r.tamanho]} pessoas.`;
  return { caminho, frase, linhas };
}

export function mensagemWhatsApp(r: Resultado, nome: string): string {
  const quem = nome.replace(/\s+/g, ' ').trim();
  const indicado = r.caminho === 'porta' ? 'um projeto com a base que vocês já têm pronta' : PRODUTOS[r.caminho].nome;
  return `${quem ? `Olá, sou ${quem}.` : 'Olá.'} ${r.frase} O mapa indicou: ${indicado}.`;
}
