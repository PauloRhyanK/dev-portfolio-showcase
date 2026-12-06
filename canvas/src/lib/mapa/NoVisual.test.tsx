import { render } from '@testing-library/react';
import { NoVisual, caminhoDoNo } from './NoVisual';

const tamanho = (d: string) => d.length;

test('sem problemas, a linha é reta', () => expect(caminhoDoNo(0)).toBe('M20,110 L380,110'));
test('cada problema a mais deixa o desenho visivelmente mais embolado', () => {
  expect(tamanho(caminhoDoNo(1))).toBeGreaterThan(tamanho(caminhoDoNo(0)) * 5);
  expect(tamanho(caminhoDoNo(2))).toBeGreaterThan(tamanho(caminhoDoNo(1)) * 1.8);
  expect(tamanho(caminhoDoNo(3))).toBeGreaterThan(tamanho(caminhoDoNo(2)) * 1.5);
});
test('acima de três problemas o desenho não muda mais, e números negativos viram zero', () => {
  expect(caminhoDoNo(7)).toBe(caminhoDoNo(3));
  expect(caminhoDoNo(-2)).toBe(caminhoDoNo(0));
});
test('o desenho começa e termina nas mesmas pontas, com qualquer quantidade', () => {
  for (const n of [0, 1, 2, 3]) { expect(caminhoDoNo(n).startsWith('M20,110')).toBe(true); expect(caminhoDoNo(n).endsWith('L380,110')).toBe(true); }
});
test('resolvido, vira linha reta com um visto por problema', () => {
  const { container } = render(<NoVisual quantidade={3} resolvido cor="#0E6243" />);
  expect(container.querySelector('path')!.getAttribute('d')).toBe('M20,110 L380,110');
  expect(container.querySelectorAll('.no-certo')).toHaveLength(3);
  expect(container.querySelector('svg')).toHaveAccessibleName('A linha ficou reta: o nó foi desfeito.');
});
test('a legenda conta os nós', () => {
  expect(render(<NoVisual quantidade={2} resolvido={false} cor="#000" />).container.querySelector('.no-contagem')!.textContent).toBe('2 nós');
  expect(render(<NoVisual quantidade={1} resolvido={false} cor="#000" />).container.querySelector('.no-contagem')!.textContent).toBe('1 nó');
});
