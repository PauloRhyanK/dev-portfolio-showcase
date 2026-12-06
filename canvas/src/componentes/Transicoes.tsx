import { useEffect } from 'react';
import { flushSync } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';

type ComTransicao = Document & { startViewTransition?: (atualizar: () => void) => unknown };

/** Volta ao topo a cada página e usa a transição nativa do navegador quando ela existe. */
export function Transicoes() {
  const navegar = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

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
