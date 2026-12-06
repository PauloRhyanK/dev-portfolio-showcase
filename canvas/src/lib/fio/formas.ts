export type Ponto = [number, number];
export type Forma = 'emaranhado' | 'linha' | 'colunas' | 'rota' | 'etapas' | 'roda';

export const N = 360;
export const LARGURA = 600;
export const ALTURA = 330;

const TAU = Math.PI * 2;
const limitar = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

/** Percorre uma linha quebrada com velocidade uniforme. */
function aoLongo(vertices: Ponto[]): (t: number) => Ponto {
  const trechos = vertices.slice(1).map((b, i) => Math.hypot(b[0] - vertices[i][0], b[1] - vertices[i][1]));
  const total = trechos.reduce((s, d) => s + d, 0);
  return t => {
    let resto = limitar(t, 0, 1) * total;
    for (let i = 0; i < trechos.length; i++) {
      if (resto <= trechos[i] || i === trechos.length - 1) {
        const f = trechos[i] === 0 ? 0 : limitar(resto / trechos[i], 0, 1);
        const a = vertices[i], b = vertices[i + 1];
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      }
      resto -= trechos[i];
    }
    return vertices[vertices.length - 1];
  };
}

function verticesColunas(): Ponto[] {
  const v: Ponto[] = [];
  for (let c = 0; c < 3; c++) {
    const x0 = 40 + c * 180;
    for (let r = 0; r < 5; r++) {
      const y = c % 2 === 0 ? 90 + r * 48 : 282 - r * 48;
      const ida = r % 2 === 0;
      v.push([ida ? x0 : x0 + 160, y], [ida ? x0 + 160 : x0, y]);
    }
  }
  return v;
}

function verticesEtapas(): Ponto[] {
  const v: Ponto[] = [[40, 290]];
  for (let i = 1; i <= 8; i++) {
    const x = 40 + i * 65;
    v.push([x, 290 - (i - 1) * 30]);
    if (i < 8) v.push([x, 290 - i * 30]);
  }
  return v;
}

const GERADORES: Record<Forma, (t: number) => Ponto> = {
  emaranhado: t => [
    limitar(300 + 185 * Math.sin(TAU * 3 * t + 0.5) * Math.cos(TAU * 1.3 * t) + 38 * Math.sin(TAU * 11 * t), 0, LARGURA),
    limitar(165 + 105 * Math.sin(TAU * 4.1 * t + 1) * Math.cos(TAU * 0.7 * t) + 24 * Math.cos(TAU * 9 * t), 0, ALTURA),
  ],
  linha: t => [40 + 520 * t, ALTURA / 2],
  colunas: aoLongo(verticesColunas()),
  rota: aoLongo([[40, 270], [150, 90], [260, 210], [370, 70], [470, 230], [560, 120]]),
  etapas: aoLongo(verticesEtapas()),
  roda: t => [300 + 130 * Math.cos(-Math.PI / 2 + TAU * t), 165 + 130 * Math.sin(-Math.PI / 2 + TAU * t)],
};

const memoria = new Map<Forma, Ponto[]>();

export function forma(nome: Forma): Ponto[] {
  let p = memoria.get(nome);
  if (!p) {
    p = Array.from({ length: N + 1 }, (_, i) => GERADORES[nome](i / N));
    memoria.set(nome, p);
  }
  return p;
}

export function interpolar(a: Ponto[], b: Ponto[], k: number): Ponto[] {
  const f = limitar(k, 0, 1);
  if (f === 0) return a;
  if (f === 1) return b;
  return a.map(([x, y], i) => [x + (b[i][0] - x) * f, y + (b[i][1] - y) * f] as Ponto);
}

export function transpor(p: Ponto[]): Ponto[] {
  return p.map(([x, y]) => [y, x] as Ponto);
}

export function caminhoSvg(p: Ponto[]): string {
  return p.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join('');
}
