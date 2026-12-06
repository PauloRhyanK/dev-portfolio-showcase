import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './estilo/tokens.css';
import './estilo/base.css';
import { Aplicacao } from './rotas';

createRoot(document.getElementById('raiz')!).render(
  <StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Aplicacao />
    </BrowserRouter>
  </StrictMode>,
);
