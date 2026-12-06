import type { IdProduto } from '../../lib/conteudo/produtos';
import type { Aresta, Faixa, No } from './geometria';

export interface DefFluxo { nos: No[]; arestas: Aresta[]; faixas: Faixa[]; descricao: string }

/** O método: uma pessoa decide (em cima), o motor executa e confere (embaixo). */
export const FLUXO_METODO: DefFluxo = {
  descricao: 'O método em sete passos: uma pessoa entende e define, o motor constrói e testa, uma pessoa aprova, o produto vai ao ar, o motor dá suporte e o ciclo recomeça.',
  faixas: [{ lin: 0, rotulo: 'uma pessoa decide' }, { lin: 1, rotulo: 'o motor executa e confere' }],
  nos: [
    { id: 'entender', titulo: 'Entender', sub: 'a sua operação', col: 0, lin: 0, tom: 'pessoa' },
    { id: 'definir', titulo: 'Definir', sub: 'o que entra', col: 1, lin: 0, tom: 'pessoa' },
    { id: 'construir', titulo: 'Construir', sub: 'em partes', col: 2, lin: 1, tom: 'motor' },
    { id: 'testar', titulo: 'Testar', sub: 'a cada mudança', col: 3, lin: 1, tom: 'motor' },
    { id: 'aprovar', titulo: 'Aprovar', sub: 'com você', col: 4, lin: 0, tom: 'pessoa' },
    { id: 'no-ar', titulo: 'No ar', sub: 'aos poucos', col: 5, lin: 0, tom: 'neutro' },
    { id: 'suporte', titulo: 'Suporte', sub: 'sempre ouvindo', col: 5, lin: 1, tom: 'motor' },
  ],
  arestas: [
    { de: 'entender', para: 'definir' }, { de: 'definir', para: 'construir' }, { de: 'construir', para: 'testar' },
    { de: 'testar', para: 'aprovar' }, { de: 'aprovar', para: 'no-ar' }, { de: 'no-ar', para: 'suporte' },
    { de: 'suporte', para: 'entender', rotulo: 'evoluir', tracejada: true },
  ],
};

const passos = (linha: number, tom: No['tom'], prefixo: string, titulos: string[]): { nos: No[]; arestas: Aresta[] } => ({
  nos: titulos.map((titulo, i) => ({ id: `${prefixo}${i}`, titulo, col: i, lin: linha, tom })),
  arestas: titulos.slice(1).map((_, i) => ({ de: `${prefixo}${i}`, para: `${prefixo}${i + 1}` })),
});

function antesEDepois(nome: string, antes: string[], depois: string[]): DefFluxo {
  const a = passos(0, 'problema', 'a', antes), d = passos(1, 'produto', 'd', depois);
  return {
    descricao: `Antes: ${antes.join(', ')}. Com o ${nome}: ${depois.join(', ')}.`,
    faixas: [{ lin: 0, rotulo: 'antes' }, { lin: 1, rotulo: `com o ${nome}` }],
    nos: [...a.nos, ...d.nos], arestas: [...a.arestas, ...d.arestas],
  };
}

/** O problema de cada produto, desenhado: o caminho de antes e o caminho com o produto. */
export const ANTES_E_DEPOIS: Record<IdProduto, DefFluxo> = {
  agroflow: antesEDepois('AgroFlow', ['Áudio', 'Ouvir', 'Anotar', 'Digitar', 'Achar o erro'], ['WhatsApp', 'Pedido montado', 'Você confere', 'Carga pronta']),
  'crm-os': antesEDepois('CRM OS', ['Planilha', 'Caderno', 'Memória', 'Meta só no fim'], ['Contato', 'Próxima ação', 'Venda', 'Meta ao vivo']),
  'church-manager': antesEDepois('Church Manager', ['Planilha', 'Grupo de mensagens', 'Sábado à noite', 'Improviso'], ['Inscrição', 'Check-in', 'Roteiro', 'Culto ao vivo']),
};
