import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@site/estilo/tokens.css';
import '@site/estilo/base.css';
import { Transicoes } from './componentes/Transicoes';
import { Aplicacao } from './rotas';

createRoot(document.getElementById('raiz')!).render(
  <StrictMode>
    <BrowserRouter future={{ v7_relativeSplatPath: true }}>
      <Transicoes />
      <Aplicacao />
    </BrowserRouter>
  </StrictMode>,
);
