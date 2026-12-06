/** O nó: sinal de marca derivado do fio. Cada produto tem o seu desenho. */
const DESENHOS = {
  kustertech: 'M1 17H8C14 17 19 13.5 19 9c0-3.2-2.2-5-4.6-5C12 4 10 6 10 9c0 4.4 4.5 8 10.5 8H27',
  agroflow: 'M1 17 7.5 6l6 9.5L19.5 5 27 13.5',
  'crm-os': 'M1 18h6.5v-4.7H14V8.6h6.5V4H27',
  'church-manager': 'M1 11h6a7 7 0 1 1 0 .01',
} as const;

export type IdSinal = keyof typeof DESENHOS;

export function Sinal({ de = 'kustertech', tamanho = 28 }: { de?: IdSinal; tamanho?: number }) {
  return (
    <svg className="sinal" viewBox="0 0 28 22" width={tamanho} height={(tamanho * 22) / 28} aria-hidden="true">
      <path d={DESENHOS[de]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
