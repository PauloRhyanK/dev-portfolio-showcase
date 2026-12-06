export type Tom = 'pessoa' | 'motor' | 'problema' | 'produto' | 'neutro';
export interface No { id: string; titulo: string; sub?: string; col: number; lin: number; tom: Tom }
export interface Aresta { de: string; para: string; rotulo?: string; tracejada?: boolean }
export interface Faixa { lin: number; rotulo: string }

export const CELULA = { largura: 190, altura: 118 };
export const CARTAO = { largura: 152, altura: 62 };
export const MARGEM = { x: 26, topo: 40, base: 34 };

export interface Caixa { x: number; y: number; cx: number; cy: number }

/** Onde fica o cartão de um nó. Na vertical (telas estreitas) colunas e linhas trocam de papel. */
export function caixaDe(no: Pick<No, 'col' | 'lin'>, vertical: boolean): Caixa {
  const c = vertical ? no.lin : no.col, l = vertical ? no.col : no.lin;
  const x = MARGEM.x + c * CELULA.largura + (CELULA.largura - CARTAO.largura) / 2;
  const y = MARGEM.topo + l * CELULA.altura + (CELULA.altura - CARTAO.altura) / 2;
  return { x, y, cx: x + CARTAO.largura / 2, cy: y + CARTAO.altura / 2 };
}

export function tamanho(nos: No[], vertical: boolean): { largura: number; altura: number } {
  const colunas = Math.max(...nos.map(n => (vertical ? n.lin : n.col))) + 1;
  const linhas = Math.max(...nos.map(n => (vertical ? n.col : n.lin))) + 1;
  return { largura: MARGEM.x * 2 + colunas * CELULA.largura, altura: MARGEM.topo + MARGEM.base + linhas * CELULA.altura };
}

const p = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`;

/**
 * Caminho em ângulo reto entre dois cartões, como num diagrama de fluxo.
 * Mesma linha: reta. Linhas diferentes: sai pelo lado, dobra no meio e entra pelo lado.
 * Quando o destino fica para trás, o caminho contorna por baixo (o retorno de um ciclo).
 */
export function rota(de: Caixa, para: Caixa, vertical: boolean, baixo: number): string {
  const mw = CARTAO.largura / 2, mh = CARTAO.altura / 2;
  if (!vertical) {
    if (para.cx > de.cx && Math.abs(para.cy - de.cy) < 1) return `M${p(de.cx + mw, de.cy)} L${p(para.cx - mw, para.cy)}`;
    if (para.cx > de.cx) { const meio = (de.cx + mw + para.cx - mw) / 2; return `M${p(de.cx + mw, de.cy)} L${p(meio, de.cy)} L${p(meio, para.cy)} L${p(para.cx - mw, para.cy)}`; }
    if (Math.abs(para.cx - de.cx) < 1) return para.cy > de.cy ? `M${p(de.cx, de.cy + mh)} L${p(para.cx, para.cy - mh)}` : `M${p(de.cx, de.cy - mh)} L${p(para.cx, para.cy + mh)}`;
    return `M${p(de.cx, de.cy + mh)} L${p(de.cx, baixo)} L${p(para.cx, baixo)} L${p(para.cx, para.cy + mh)}`;
  }
  if (para.cy > de.cy && Math.abs(para.cx - de.cx) < 1) return `M${p(de.cx, de.cy + mh)} L${p(para.cx, para.cy - mh)}`;
  if (para.cy > de.cy) { const meio = (de.cy + mh + para.cy - mh) / 2; return `M${p(de.cx, de.cy + mh)} L${p(de.cx, meio)} L${p(para.cx, meio)} L${p(para.cx, para.cy - mh)}`; }
  if (Math.abs(para.cy - de.cy) < 1) return para.cx > de.cx ? `M${p(de.cx + mw, de.cy)} L${p(para.cx - mw, para.cy)}` : `M${p(de.cx - mw, de.cy)} L${p(para.cx + mw, para.cy)}`;
  const lado = MARGEM.x * 0.45;
  return `M${p(de.cx - mw, de.cy)} L${p(lado, de.cy)} L${p(lado, para.cy)} L${p(para.cx - mw, para.cy)}`;
}

/** Ponto do meio de um caminho de segmentos retos, para o rótulo da ligação. */
export function meioDe(d: string): [number, number] {
  const pts = [...d.matchAll(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g)].map(m => [Number(m[1]), Number(m[2])] as [number, number]);
  const trechos = pts.slice(1).map((b, i) => Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1]));
  let resto = trechos.reduce((s, t) => s + t, 0) / 2;
  for (let i = 0; i < trechos.length; i++) {
    if (resto <= trechos[i]) { const f = trechos[i] ? resto / trechos[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; }
    resto -= trechos[i];
  }
  return pts[pts.length - 1];
}
