import type { ReactNode } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Demo as DemoAgroflow } from './demos/agroflow/Demo';
import { Direcao } from './direcao/Direcao';
import { Roteiro } from './demos/Roteiro';
import { ROTEIROS } from './demos/roteiros';
import { Home } from './paginas/Home';
import { Mapa } from './paginas/Mapa';
import { Metodo } from './paginas/Metodo';
import { Privacidade } from './paginas/Privacidade';
import { Produto } from './paginas/Produto';
import { SistemaVisual } from './paginas/SistemaVisual';
import { Quadro } from './quadro/Quadro';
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
  { caminho: '/p/direcao', titulo: 'Direção de arte' },
];

const TELAS: Record<string, ReactNode> = {
  '/': <Quadro />,
  '/p/home': <Home />,
  '/p/agroflow': <Produto key="agroflow" id="agroflow" demo={<DemoAgroflow />} />,
  '/p/crm-os': <Produto key="crm-os" id="crm-os" demo={<Roteiro passos={ROTEIROS['crm-os']} />} />,
  '/p/church-manager': <Produto key="church-manager" id="church-manager" demo={<Roteiro passos={ROTEIROS['church-manager']} />} />,
  '/p/metodo': <Metodo />,
  '/p/mapa': <Mapa />,
  '/p/privacidade': <Privacidade />,
  '/p/sistema-visual': <SistemaVisual />,
  '/p/direcao': <Direcao />,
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
