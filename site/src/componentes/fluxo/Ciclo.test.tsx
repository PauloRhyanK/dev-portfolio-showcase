import { render } from '@testing-library/react';
import { Ciclo, PASSOS_DO_CICLO, posicoes } from './Ciclo';

test('as posições formam uma roda: começa no topo e segue o relógio', () => {
  const p = posicoes(4, 100, 100, 50, 50).map(([x, y]) => [Math.round(x), Math.round(y)]);
  expect(p).toEqual([[100, 50], [150, 100], [100, 150], [50, 100]]);
});
test('o ciclo tem seis passos, metade decidida por uma pessoa e metade feita pela IA', () => {
  expect(PASSOS_DO_CICLO).toHaveLength(6);
  expect(PASSOS_DO_CICLO.filter(p => p.quem === 'pessoa')).toHaveLength(3);
  for (const p of PASSOS_DO_CICLO) expect(p.valor.split(' ').length, p.valor).toBeLessThanOrEqual(5);
});
test('nenhum passo fala em "motor"', () => {
  const { container } = render(<Ciclo id="t" />);
  expect(container.textContent).not.toMatch(/motor/i);
  for (const desenho of ['.so-largo', '.so-estreito']) {
    expect(container.querySelectorAll(`${desenho} .ciclo-no`)).toHaveLength(6);
    expect(container.querySelectorAll(`${desenho} .ciclo-seta`)).toHaveLength(6);
  }
  expect(container.querySelector('.ciclo')).toHaveAttribute('data-fase', 'parado'); // sem observador (como no servidor), tudo já visível
  expect(container.querySelector('desc')!.textContent).toMatch(/o ciclo recomeça/);
});
