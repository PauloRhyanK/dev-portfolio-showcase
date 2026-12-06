import { render } from '@testing-library/react';
import { Fio } from './Fio';
import { caminhoSvg, forma, transpor } from './formas';
import type { Marco } from './trilha';

const TRILHA_HOME: Marco[] = [{ em: 0, forma: 'emaranhado' }, { em: 1, forma: 'linha' }];

test('desenha o caminho do quadro pedido', () => {
  const { container } = render(<Fio trilha={TRILHA_HOME} progresso={1} cor="#0F2420" vertical={false} />);
  expect(container.querySelector('path')!.getAttribute('d')).toBe(caminhoSvg(forma('linha')));
  expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
});
test('vertical usa a área transposta', () => {
  const { container } = render(<Fio trilha={TRILHA_HOME} progresso={0} cor="#0F2420" vertical />);
  expect(container.querySelector('svg')).toHaveAttribute('viewBox', '0 0 330 600');
  expect(container.querySelector('path')!.getAttribute('d')).toBe(caminhoSvg(transpor(forma('emaranhado'))));
});
test('expõe o progresso com no máximo duas casas', () => {
  const { container } = render(<Fio trilha={TRILHA_HOME} progresso={0.4567} cor="#0F2420" vertical={false} />);
  expect(container.querySelector('svg')).toHaveAttribute('data-progresso', '0.46');
});
