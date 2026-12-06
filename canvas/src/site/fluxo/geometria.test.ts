import { CARTAO, CELULA, caixaDe, meioDe, rota, tamanho, type No } from './geometria';

const no = (id: string, col: number, lin: number): No => ({ id, titulo: id, col, lin, tom: 'neutro' });

test('cartões de colunas vizinhas não se tocam', () => {
  const a = caixaDe(no('a', 0, 0), false), b = caixaDe(no('b', 1, 0), false);
  expect(b.x - (a.x + CARTAO.largura)).toBe(CELULA.largura - CARTAO.largura);
  expect(a.cy).toBe(b.cy);
});
test('na vertical, coluna vira linha', () => {
  const h = caixaDe(no('a', 2, 1), false), v = caixaDe(no('a', 2, 1), true);
  expect(v.x).toBe(caixaDe(no('x', 1, 0), false).x);
  expect(v.y).toBe(caixaDe(no('x', 0, 2), false).y);
  expect(h.x).not.toBe(v.x);
});
test('o tamanho cobre todos os nós, nos dois sentidos', () => {
  const nos = [no('a', 0, 0), no('b', 3, 1)];
  const h = tamanho(nos, false), v = tamanho(nos, true);
  expect(h.largura).toBeGreaterThan(caixaDe(nos[1], false).x + CARTAO.largura);
  expect(h.altura).toBeGreaterThan(caixaDe(nos[1], false).y + CARTAO.altura);
  expect(v.largura).toBeLessThan(h.largura);
  expect(v.altura).toBeGreaterThan(h.altura);
});
test('mesma linha: uma reta da borda direita à borda esquerda', () => {
  const a = caixaDe(no('a', 0, 0), false), b = caixaDe(no('b', 1, 0), false);
  expect(rota(a, b, false, 400)).toBe(`M${(a.cx + CARTAO.largura / 2).toFixed(1)},${a.cy.toFixed(1)} L${(b.cx - CARTAO.largura / 2).toFixed(1)},${b.cy.toFixed(1)}`);
});
test('linhas diferentes: só segmentos em ângulo reto', () => {
  const a = caixaDe(no('a', 0, 0), false), b = caixaDe(no('b', 1, 1), false);
  const pts = [...rota(a, b, false, 400).matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map(m => [Number(m[1]), Number(m[2])]);
  expect(pts).toHaveLength(4);
  for (let i = 1; i < pts.length; i++) expect(pts[i][0] === pts[i - 1][0] || pts[i][1] === pts[i - 1][1]).toBe(true);
});
test('retorno de ciclo contorna por baixo dos cartões', () => {
  const a = caixaDe(no('a', 3, 1), false), b = caixaDe(no('b', 0, 0), false);
  const pts = [...rota(a, b, false, 333).matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map(m => Number(m[2]));
  expect(Math.max(...pts)).toBe(333);
});
test('meioDe acha o meio de uma reta e de um cotovelo', () => {
  expect(meioDe('M0.0,0.0 L100.0,0.0')).toEqual([50, 0]);
  expect(meioDe('M0.0,0.0 L100.0,0.0 L100.0,100.0')).toEqual([100, 0]);
});
