import { ALTURA, LARGURA, N, caminhoSvg, forma, interpolar, transpor, type Forma } from './formas';
import { TRILHA_HOME, corEm, quadro } from './trilha';

const FORMAS: Forma[] = ['emaranhado', 'linha', 'colunas', 'rota', 'etapas', 'roda'];
test.each(FORMAS)('%s tem N + 1 pontos dentro da área', nome => {
  const p = forma(nome);
  expect(p).toHaveLength(N + 1);
  for (const [x, y] of p) {
    expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThanOrEqual(LARGURA);
    expect(y).toBeGreaterThanOrEqual(0); expect(y).toBeLessThanOrEqual(ALTURA);
  }
});
test('forma é determinística', () => expect(forma('emaranhado')).toEqual(forma('emaranhado')));
test('linha é horizontal no meio', () => { for (const [, y] of forma('linha')) expect(y).toBe(ALTURA / 2); });
test('roda fecha o círculo', () => { const p = forma('roda'); expect(p[0][0]).toBeCloseTo(p[N][0], 1); expect(p[0][1]).toBeCloseTo(p[N][1], 1); });
test('etapas nunca volta para a esquerda', () => { const p = forma('etapas'); for (let i = 1; i <= N; i++) expect(p[i][0]).toBeGreaterThanOrEqual(p[i - 1][0]); });
test('interpolar respeita os extremos e limita k', () => {
  const a = forma('emaranhado'), b = forma('linha');
  expect(interpolar(a, b, 0)).toEqual(a); expect(interpolar(a, b, 1)).toEqual(b);
  expect(interpolar(a, b, -3)).toEqual(a); expect(interpolar(a, b, 9)).toEqual(b);
});
test('transpor troca os eixos', () => expect(transpor([[10, 20]])).toEqual([[20, 10]]));
test('caminhoSvg começa com M e tem N segmentos L', () => { const d = caminhoSvg(forma('linha')); expect(d.startsWith('M')).toBe(true); expect(d.match(/L/g)).toHaveLength(N); });
test('quadro devolve a forma exata em cada marco e nas pontas', () => {
  expect(quadro(TRILHA_HOME, 0)).toEqual(forma('emaranhado'));
  expect(quadro(TRILHA_HOME, 1)).toEqual(forma('linha'));
  expect(quadro(TRILHA_HOME, 0.46)).toEqual(forma('rota'));
  expect(quadro(TRILHA_HOME, 2)).toEqual(forma('linha'));
});
test('quadro entre dois marcos fica entre as duas formas', () => {
  const meio = quadro(TRILHA_HOME, 0.27), a = forma('emaranhado'), b = forma('linha');
  expect(meio).not.toEqual(a); expect(meio).not.toEqual(b);
  expect(meio[0][1]).toBeCloseTo((a[0][1] + b[0][1]) / 2, 5);
});
test('corEm troca de cor dentro de cada prova', () => {
  expect(corEm(0.1)).toBe('#0F2420'); expect(corEm(0.46)).toBe('#157A54');
  expect(corEm(0.56)).toBe('#1D5FA6'); expect(corEm(0.66)).toBe('#B8791A'); expect(corEm(0.9)).toBe('#0F2420');
});
