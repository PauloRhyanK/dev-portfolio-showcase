import { useEffect } from 'react';
import { flushSync } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';

type ComTransicao = Document & { startViewTransition?: (atualizar: () => void) => unknown };

/** Volta ao topo a cada página e usa a transição nativa do navegador quando ela existe. */
export function Transicoes() {
  const navegar = useNavigate();
  const { pathname, search, hash } = useLocation();

  // A cada página: topo, ou o trecho pedido na âncora (usado pelas pranchas do quadro).
  useEffect(() => {
    const alvo = hash ? document.getElementById(hash.slice(1)) : null;
    if (alvo) alvo.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  // ?tipo=a|b|c troca o par de fontes da página inteira.
  useEffect(() => {
    const tipo = new URLSearchParams(search).get('tipo');
    if (tipo === 'b' || tipo === 'c') document.documentElement.dataset.tipo = tipo;
    else if (tipo === 'a') document.documentElement.dataset.tipo = 'a';
  }, [search]);

  useEffect(() => {
    const doc = document as ComTransicao;
    if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const aoClicar = (ev: MouseEvent) => {
      if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      const link = (ev.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link || link.target === '_blank' || link.origin !== location.origin) return;
      if (link.pathname === location.pathname) return; // âncoras da própria página seguem o padrão
      ev.preventDefault();
      doc.startViewTransition!(() => flushSync(() => navegar(link.pathname + link.search + link.hash)));
    };
    document.addEventListener('click', aoClicar, true);
    return () => document.removeEventListener('click', aoClicar, true);
  }, [navegar]);

  return null;
}
