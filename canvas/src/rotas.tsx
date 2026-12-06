import type { ReactNode } from 'react';
import { Route, Routes } from 'react-router-dom';
import { SistemaVisual } from './paginas/SistemaVisual';
import { Quadro } from './quadro/Quadro';

/** O canvas tem duas telas próprias: o quadro e a prancha de sistema visual. As páginas do site vivem em `site/`. */
export const ROTAS: { caminho: string; titulo: string }[] = [
  { caminho: '/', titulo: 'Quadro' },
  { caminho: '/p/sistema-visual', titulo: 'Sistema visual' },
];

const TELAS: Record<string, ReactNode> = {
  '/': <Quadro />,
  '/p/sistema-visual': <SistemaVisual />,
};

export function Aplicacao() {
  return (
    <Routes>
      {ROTAS.map(r => <Route key={r.caminho} path={r.caminho} element={TELAS[r.caminho]} />)}
    </Routes>
  );
}
