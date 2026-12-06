import { useEffect, useRef, useState } from 'react';
import './fluxo.css';

const consulta = (q: string) => typeof matchMedia === 'function' && matchMedia(q).matches;

export interface Passo { titulo: string; valor: string; quem: 'pessoa' | 'ia' }

/** O ciclo do método: seis passos em roda, cada um com o que você ganha, e o produto no centro. */
export const PASSOS_DO_CICLO: Passo[] = [
  { titulo: 'Ouvir', valor: 'entendemos a sua operação', quem: 'pessoa' },
  { titulo: 'Desenhar', valor: 'você vê antes de existir', quem: 'pessoa' },
  { titulo: 'Construir', valor: 'pronto em partes, rápido', quem: 'ia' },
  { titulo: 'Testar', valor: 'nada quebra sem aviso', quem: 'ia' },
  { titulo: 'Entregar', valor: 'entra aos poucos', quem: 'pessoa' },
  { titulo: 'Melhorar', valor: 'cresce com o uso', quem: 'ia' },
];

/** Posição de cada passo numa elipse, começando no topo e seguindo o relógio. */
export function posicoes(n: number, cx: number, cy: number, rx: number, ry: number): [number, number][] {
  return Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
}

export function Ciclo({ id, passos = PASSOS_DO_CICLO }: { id: string; passos?: Passo[] }) {
  const raiz = useRef<HTMLDivElement>(null);
  const [estreito, definirEstreito] = useState(() => consulta('(max-width: 700px)'));
  const [visto, definirVisto] = useState(() => consulta('(prefers-reduced-motion: reduce)') || typeof IntersectionObserver !== 'function');
  const parado = consulta('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    if (typeof matchMedia !== 'function') return;
    const m = matchMedia('(max-width: 700px)');
    const ouvir = () => definirEstreito(m.matches);
    m.addEventListener('change', ouvir);
    return () => m.removeEventListener('change', ouvir);
  }, []);
  useEffect(() => {
    if (visto || !raiz.current) return;
    const o = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) definirVisto(true); }, { threshold: 0.3 });
    o.observe(raiz.current);
    return () => o.disconnect();
  }, [visto]);

  const g = estreito ? { w: 400, h: 620, rx: 118, ry: 236, cw: 150, ch: 62 } : { w: 760, h: 520, rx: 270, ry: 190, cw: 176, ch: 66 };
  const cx = g.w / 2, cy = g.h / 2;
  const pts = posicoes(passos.length, cx, cy, g.rx, g.ry);
  const anel = `M${cx},${cy - g.ry} A${g.rx},${g.ry} 0 1 1 ${cx - 0.01},${cy - g.ry}`;
  const descricao = `O ciclo do método: ${passos.map(p => `${p.titulo} (${p.valor})`).join(', ')}. Depois de melhorar, o ciclo recomeça, e o produto fica melhor a cada volta.`;

  return (
    <div className="ciclo" ref={raiz} data-visto={visto}>
      <svg viewBox={`0 0 ${g.w} ${g.h}`} role="img" aria-labelledby={`${id}-desc`} style={{ maxWidth: g.w }}>
        <desc id={`${id}-desc`}>{descricao}</desc>
        <path id={`${id}-anel`} className="ciclo-anel" d={anel} pathLength={1} />
        {pts.map(([x, y], i) => {
          // uma seta no meio do arco entre este passo e o próximo, apontando no sentido do relógio
          const a = -Math.PI / 2 + ((i + 0.5) * 2 * Math.PI) / passos.length;
          const sx = cx + g.rx * Math.cos(a), sy = cy + g.ry * Math.sin(a);
          const giro = (Math.atan2(g.ry * Math.cos(a), -g.rx * Math.sin(a)) * 180) / Math.PI;
          return <path key={`s${i}`} className="ciclo-seta" d="M-6,-5 L4,0 L-6,5" transform={`translate(${sx}, ${sy}) rotate(${giro})`} style={{ ['--ordem' as string]: i }} />;
        })}
        {!parado && visto && <circle r="5" className="ciclo-ponto"><animateMotion dur="9s" repeatCount="indefinite"><mpath href={`#${id}-anel`} /></animateMotion></circle>}
        <g className="ciclo-centro">
          <text x={cx} y={cy - 4} textAnchor="middle" className="ciclo-centro-titulo">Seu produto</text>
          <text x={cx} y={cy + 20} textAnchor="middle" className="ciclo-centro-sub">melhor a cada volta</text>
        </g>
        {passos.map((p, i) => (
          <g key={p.titulo} className="ciclo-no" data-quem={p.quem} style={{ ['--ordem' as string]: i }} transform={`translate(${pts[i][0] - g.cw / 2}, ${pts[i][1] - g.ch / 2})`}>
            <rect width={g.cw} height={g.ch} rx={14} />
            <text className="ciclo-numero" x={14} y={22}>{i + 1}</text>
            <text className="fluxo-titulo" x={g.cw / 2} y={28} textAnchor="middle">{p.titulo}</text>
            <text className="fluxo-sub" x={g.cw / 2} y={47} textAnchor="middle">{p.valor}</text>
          </g>
        ))}
      </svg>
      <ul className="legenda-fluxo" aria-hidden="true">
        <li data-tom="pessoa">uma pessoa decide com você</li>
        <li data-tom="motor">nossa IA faz o trabalho pesado</li>
      </ul>
      <ol className="so-leitor">{passos.map(p => <li key={p.titulo}>{p.titulo}: {p.valor}</li>)}</ol>
    </div>
  );
}
