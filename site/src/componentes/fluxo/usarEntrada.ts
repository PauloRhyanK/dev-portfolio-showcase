import { useEffect, useState, type RefObject } from 'react';

/**
 * Fase da animação de entrada de um diagrama.
 * - 'parado': estado do HTML que vem do servidor. Tudo visível, nada animando. É o que se vê sem JavaScript,
 *   com movimento reduzido, e quando o diagrama já está na tela ao carregar.
 * - 'esperando': o diagrama está abaixo da tela e vai entrar animando.
 * - 'visto': entrou na tela; a animação de entrada roda.
 */
export type Fase = 'parado' | 'esperando' | 'visto';

export function usarEntrada(raiz: RefObject<HTMLElement>, limiar = 0.25): { fase: Fase; emMovimento: boolean } {
  const [fase, definirFase] = useState<Fase>('parado');
  const [emMovimento, definirMovimento] = useState(false);

  useEffect(() => {
    const el = raiz.current;
    if (!el || typeof IntersectionObserver !== 'function' || typeof matchMedia !== 'function') return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    definirMovimento(true);
    if (el.getBoundingClientRect().top < innerHeight * 0.9) return; // já está à vista: fica como veio
    definirFase('esperando');
    const o = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { definirFase('visto'); o.disconnect(); } }, { threshold: limiar });
    o.observe(el);
    return () => o.disconnect();
  }, [raiz, limiar]);

  return { fase, emMovimento };
}
