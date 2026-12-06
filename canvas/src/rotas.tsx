import type { ReactNode } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Demo as DemoAgroflow } from './demos/agroflow/Demo';
import { Home } from './paginas/Home';
import { Mapa } from './paginas/Mapa';
import { Produto } from './paginas/Produto';
import { Marcador } from './paginas/Marcador';

export const ROTAS: { caminho: string; titulo: string }[] = [
  { caminho: '/', titulo: 'Quadro' },
  { caminho: '/p/home', titulo: 'Home' },
  { caminho: '/p/agroflow', titulo: 'AgroFlow' },
  { caminho: '/p/crm-os', titulo: 'CRM OS' },
  { caminho: '/p/church-manager', titulo: 'Church Manager' },
  { caminho: '/p/metodo', titulo: 'Método' },
  { caminho: '/p/mapa', titulo: 'Mapa da operação' },
  { caminho: '/p/privacidade', titulo: 'Privacidade' },
  { caminho: '/p/sistema-visual', titulo: 'Sistema visual' },
];

const TELAS: Record<string, ReactNode> = {
  '/p/home': <Home />,
  '/p/agroflow': <Produto id="agroflow" demo={<DemoAgroflow />} />,
  '/p/mapa': <Mapa />,
};

export function Aplicacao() {
  return (
    <Routes>
      {ROTAS.map(r => (
        <Route key={r.caminho} path={r.caminho} element={TELAS[r.caminho] ?? <Marcador titulo={r.titulo} />} />
      ))}
    </Routes>
  );
}
