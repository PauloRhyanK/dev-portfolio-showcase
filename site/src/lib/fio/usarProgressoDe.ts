import { useEffect, useState, type RefObject } from 'react';
import gsap from 'gsap';

const consulta = (q: string) => typeof matchMedia === 'function' && matchMedia(q).matches;

function progressoFixo(): number | null {
  if (typeof location === 'undefined') return null;
  const bruto = new URLSearchParams(location.search).get('progresso');
  if (bruto === null) return null;
  const n = Number(bruto);
  return Number.isFinite(n) ? Math.min(Math.max(n, 0), 1) : null;
}

/**
 * Progresso de 0 a 1 de uma animação que toca inteira quando o trecho aparece na tela.
 * Ela corre no tempo, não no scroll: quem rola depressa ainda vê o desenho se resolver.
 * Fica fixa com ?progresso e já resolvida (1) com movimento reduzido.
 */
export function usarProgressoDe(trecho: RefObject<HTMLElement>, duracao = 2.4): number {
  // Começa em 0 no servidor e no navegador (o HTML tem que ser o mesmo); o efeito ajusta depois.
  const [progresso, definir] = useState(0);

  useEffect(() => {
    const fixo = progressoFixo();
    const reduzido = consulta('(prefers-reduced-motion: reduce)');
    if (fixo !== null) { definir(fixo); return; }
    if (reduzido) { definir(1); return; }
    if (!trecho.current || typeof IntersectionObserver !== 'function') return;
    const estado = { v: 0 };
    let animacao: gsap.core.Tween | undefined;
    const observador = new IntersectionObserver(entradas => {
      if (!entradas.some(e => e.isIntersecting)) return;
      observador.disconnect();
      animacao = gsap.to(estado, { v: 1, duration: duracao, delay: 0.35, ease: 'power2.inOut', onUpdate: () => definir(estado.v) });
    }, { threshold: 0.45 });
    observador.observe(trecho.current);
    return () => { observador.disconnect(); animacao?.kill(); };
  }, [trecho, duracao]);

  return progresso;
}
