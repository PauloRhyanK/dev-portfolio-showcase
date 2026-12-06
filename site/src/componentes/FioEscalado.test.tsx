import { render } from '@testing-library/react';
import { FioEscalado } from './FioEscalado';

test('sem medida do bloco, desenha na área de base', () => {
  const { container } = render(<FioEscalado d="M0,10 C20,10 22,2 34,4 L100,20" base={[100, 20]} rolagem />);
  expect(container.querySelector('svg')).toHaveAttribute('viewBox', '0 0 100 20');
  expect(container.querySelector('path')).toHaveAttribute('d', 'M0.0,10.0 C20.0,10.0 22.0,2.0 34.0,4.0 L100.0,20.0');
  expect(container.querySelector('path')).toHaveAttribute('data-fio-rolagem');
});
test('redesenha o caminho em pixels do bloco medido', () => {
  const largura = vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(400);
  const altura = vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(50);
  const { container } = render(<FioEscalado d="M0,10 L100,20" base={[100, 20]} fio={0.7} />);
  expect(container.querySelector('svg')).toHaveAttribute('viewBox', '0 0 400 50');
  expect(container.querySelector('path')).toHaveAttribute('d', 'M0.0,25.0 L400.0,50.0');
  expect(container.querySelector('path')).toHaveAttribute('data-fio', '0.7');
  largura.mockRestore(); altura.mockRestore();
});
