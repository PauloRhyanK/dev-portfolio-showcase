import { useEffect, useState, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const consulta = (q: string) => typeof matchMedia === 'function' && matchMedia(q).matches;

function progressoFixo(): number | null {
  const bruto = new URLSearchParams(location.search).get('progresso');
  if (bruto === null) return null;
  const n = Number(bruto);
  return Number.isFinite(n) ? Math.min(Math.max(n, 0), 1) : null;
}

/** Quanto do trecho já passou pela tela, de 0 a 1. Fixo com ?progresso; 1 com movimento reduzido. */
export function usarProgressoDe(trecho: RefObject<HTMLElement>): number {
  const fixo = progressoFixo();
  const reduzido = consulta('(prefers-reduced-motion: reduce)');
  const [progresso, definir] = useState(fixo ?? (reduzido ? 1 : 0));

  useEffect(() => {
    if (fixo !== null || reduzido || !trecho.current) return;
    const gatilho = ScrollTrigger.create({ trigger: trecho.current, start: 'top 75%', end: 'bottom 60%', onUpdate: g => definir(g.progress) });
    return () => gatilho.kill();
  }, [fixo, reduzido, trecho]);

  return progresso;
}
