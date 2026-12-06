import type { ReactNode } from 'react';

export type IdSinal = 'kustertech' | 'agroflow' | 'crm-os' | 'church-manager';

const TRACO = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const ponta = (cx: number, cy: number, r = 2.7) => <circle cx={cx} cy={cy} r={r} fill="currentColor" />;

/** Roda do Church Manager: seis pessoas num círculo; a última fecha a roda. */
const RODA = Array.from({ length: 6 }, (_, i) => {
  const a = (-150 + i * 60) * (Math.PI / 180);
  return [16 + 10 * Math.cos(a), 16 + 10 * Math.sin(a)] as const;
});

/**
 * Os sinais da marca, numa grade de 32 × 32. Todos são o mesmo fio e terminam numa ponta cheia:
 * o nó (KusterTech), a rota com paradas (AgroFlow), os degraus (CRM OS) e a roda (Church Manager).
 */
const DESENHOS: Record<IdSinal, ReactNode> = {
  kustertech: (
    <>
      {/* o fio entra, dá a volta e passa por baixo de si mesmo: a falha no traço é o cruzamento */}
      <path {...TRACO} d="M3 23h7c6.5 0 12-4.4 12-10.5a6 6 0 1 0-12 0" />
      <path {...TRACO} d="M10.4 16.4c1.3 3.9 5.3 6.6 10.6 6.6h4" />
      {ponta(27.5, 23)}
    </>
  ),
  agroflow: (
    <>
      <path {...TRACO} d="M6.6 22.2 11.5 10l7 10.5L25 8.5" />
      <circle cx={5} cy={25} r={2.4} fill="none" stroke="currentColor" strokeWidth={2.3} />
      {ponta(11.5, 10, 1.9)}
      {ponta(18.5, 20.5, 1.9)}
      {ponta(26, 6.6)}
    </>
  ),
  'crm-os': (
    <>
      <path {...TRACO} d="M3 27h7v-7h7v-7h7V8.5" />
      {ponta(24, 5.6)}
    </>
  ),
  'church-manager': (
    <>
      <path {...TRACO} d={`M${RODA[0][0].toFixed(2)} ${RODA[0][1].toFixed(2)}A10 10 0 1 1 ${RODA[5][0].toFixed(2)} ${RODA[5][1].toFixed(2)}`} />
      {RODA.slice(0, 5).map(([x, y]) => <circle key={`${x}`} cx={x} cy={y} r={1.9} fill="currentColor" />)}
      {ponta(RODA[5][0], RODA[5][1])}
    </>
  ),
};

interface Props {
  de?: IdSinal;
  tamanho?: number;
  /** Mostra o sinal dentro de um selo cheio, na cor do produto: para os pontos em que ele é a identidade. */
  selo?: boolean;
}

export function Sinal({ de = 'kustertech', tamanho = 28, selo = false }: Props) {
  const desenho = (
    <svg className={selo ? undefined : 'sinal'} viewBox="0 0 32 32" width={selo ? tamanho * 0.62 : tamanho} height={selo ? tamanho * 0.62 : tamanho} aria-hidden="true">
      {DESENHOS[de]}
    </svg>
  );
  if (!selo) return desenho;
  return <span className="sinal selo-sinal" style={{ width: tamanho, height: tamanho }} aria-hidden="true">{desenho}</span>;
}
