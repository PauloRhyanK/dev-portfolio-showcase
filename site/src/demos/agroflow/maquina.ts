export interface Linha { produto: string; quantidade: number; unidade: 'cx' | 'mç'; situacao: 'conferido' | 'duvida'; pergunta?: string }
export interface Estado { fase: 'conferindo' | 'confirmado' | 'enviado'; linhas: Linha[] }
export type Acao = { tipo: 'resolver'; indice: number; quantidade: number } | { tipo: 'confirmar' } | { tipo: 'enviar' };

export function reduzir(e: Estado, a: Acao): Estado {
  switch (a.tipo) {
    case 'resolver': {
      const linha = e.linhas[a.indice];
      if (e.fase !== 'conferindo' || !linha || !(a.quantidade > 0)) return e;
      return { ...e, linhas: e.linhas.map((l, i) => (i === a.indice ? { ...l, quantidade: a.quantidade, situacao: 'conferido' } : l)) };
    }
    case 'confirmar':
      return e.fase === 'conferindo' && e.linhas.every(l => l.situacao === 'conferido') ? { ...e, fase: 'confirmado' } : e;
    case 'enviar':
      return e.fase === 'confirmado' ? { ...e, fase: 'enviado' } : e;
  }
}

export function totalPorProduto(linhas: Linha[]): { produto: string; quantidade: number; unidade: string }[] {
  const soma = new Map<string, { produto: string; quantidade: number; unidade: string }>();
  for (const l of linhas) {
    const chave = `${l.produto}|${l.unidade}`;
    const atual = soma.get(chave);
    if (atual) atual.quantidade += l.quantidade;
    else soma.set(chave, { produto: l.produto, quantidade: l.quantidade, unidade: l.unidade });
  }
  return [...soma.values()];
}
