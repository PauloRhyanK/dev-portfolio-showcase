import { useLayoutEffect, useRef, useState } from 'react';

interface Props {
  /** Caminho com coordenadas absolutas em pares "x,y", desenhado numa área de `base`. */
  d: string;
  base?: [number, number];
  className?: string;
  /** Até onde o fio se desenha sozinho ao carregar (0 a 1); o resto vem com o scroll. */
  fio?: number;
  /** O fio se desenha só com o scroll. */
  rolagem?: boolean;
}

/**
 * Fio que ocupa o bloco inteiro sem deformar o traço: mede o bloco e redesenha o caminho em pixels.
 * (Esticar o SVG e pedir traço que não escala quebra o tracejado usado para desenhar o fio aos poucos.)
 */
export function FioEscalado({ d, base = [100, 100], className, fio, rolagem }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const [tamanho, definir] = useState<[number, number]>(base);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const medir = () => { if (el.clientWidth > 0 && el.clientHeight > 0) definir([el.clientWidth, el.clientHeight]); };
    medir();
    if (typeof ResizeObserver !== 'function') return;
    const observador = new ResizeObserver(medir);
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  const [largura, altura] = tamanho;
  const sx = largura / base[0], sy = altura / base[1];
  const caminho = d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (_, x, y) => `${(Number(x) * sx).toFixed(1)},${(Number(y) * sy).toFixed(1)}`);
  return (
    <svg ref={ref} className={className} viewBox={`0 0 ${largura} ${altura}`} aria-hidden="true">
      <path d={caminho} pathLength={1} data-fio={fio} data-fio-rolagem={rolagem ? '' : undefined} />
    </svg>
  );
}
