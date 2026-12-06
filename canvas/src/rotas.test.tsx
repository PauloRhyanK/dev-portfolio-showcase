import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Aplicacao, ROTAS } from './rotas';

test('declara as rotas do canvas', () => {
  expect(ROTAS.map(r => r.caminho)).toEqual(['/', '/p/home', '/p/agroflow', '/p/crm-os', '/p/church-manager', '/p/metodo', '/p/mapa', '/p/privacidade', '/p/sistema-visual', '/p/direcao']);
});
test.each(ROTAS.filter(r => r.caminho !== '/'))('$caminho renderiza um h1', ({ caminho }) => {
  render(<MemoryRouter initialEntries={[caminho]}><Aplicacao /></MemoryRouter>);
  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
});
