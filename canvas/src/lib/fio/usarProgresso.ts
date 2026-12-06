import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const consulta = (q: string) => typeof matchMedia === 'function' && matchMedia(q).matches;

function progressoFixo(): number | null {
  const bruto = new URLSearchParams(location.search).get('progresso');
  if (bruto === null) return null;
  const n = Number(bruto);
  return Number.isFinite(n) ? Math.min(Math.max(n, 0), 1) : null;
}

/** Progresso do scroll da página, de 0 a 1. Fixo com ?progresso; 1 com movimento reduzido. */
export function usarProgresso(): number {
  const fixo = progressoFixo();
  const reduzido = consulta('(prefers-reduced-motion: reduce)');
  const [progresso, definir] = useState(fixo ?? (reduzido ? 1 : 0));

  useEffect(() => {
    if (fixo !== null || reduzido) return;
    const gatilho = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: g => definir(g.progress) });
    let lenis: Lenis | undefined;
    let marcar: ((t: number) => void) | undefined;
    if (consulta('(hover: hover) and (pointer: fine)')) {
      lenis = new Lenis();
      lenis.on('scroll', ScrollTrigger.update);
      marcar = t => lenis!.raf(t * 1000);
      gsap.ticker.add(marcar);
      gsap.ticker.lagSmoothing(0);
    }
    return () => {
      gatilho.kill();
      if (marcar) gsap.ticker.remove(marcar);
      lenis?.destroy();
    };
  }, [fixo, reduzido]);

  return progresso;
}

export function usarVertical(): boolean {
  const [vertical, definir] = useState(() => consulta('(max-width: 767px)'));
  useEffect(() => {
    if (typeof matchMedia !== 'function') return;
    const m = matchMedia('(max-width: 767px)');
    const ouvir = () => definir(m.matches);
    m.addEventListener('change', ouvir);
    return () => m.removeEventListener('change', ouvir);
  }, []);
  return vertical;
}
