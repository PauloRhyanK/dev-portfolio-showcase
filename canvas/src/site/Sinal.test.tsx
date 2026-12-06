import { render } from '@testing-library/react';
import { Sinal, type IdSinal } from './Sinal';

const TODOS: IdSinal[] = ['kustertech', 'agroflow', 'crm-os', 'church-manager'];

test.each(TODOS)('%s é decorativo e termina numa ponta cheia', de => {
  const { container } = render(<Sinal de={de} />);
  expect(container.querySelector('.sinal')).toHaveAttribute('aria-hidden', 'true');
  expect(container.querySelector('svg')).toHaveAttribute('viewBox', '0 0 32 32');
  expect(container.querySelectorAll('circle[fill="currentColor"]').length).toBeGreaterThan(0);
});
test('os quatro desenhos são diferentes entre si', () => {
  const desenhos = TODOS.map(de => render(<Sinal de={de} />).container.querySelector('svg')!.innerHTML);
  expect(new Set(desenhos).size).toBe(4);
});
test('a roda tem seis pessoas', () => {
  expect(render(<Sinal de="church-manager" />).container.querySelectorAll('circle')).toHaveLength(6);
});
test('em selo, o sinal ocupa um quadro do tamanho pedido', () => {
  const { container } = render(<Sinal de="agroflow" tamanho={48} selo />);
  const selo = container.querySelector('.selo-sinal') as HTMLElement;
  expect(selo.style.width).toBe('48px');
  expect(selo.querySelector('svg')).toHaveAttribute('width', String(48 * 0.62));
});
