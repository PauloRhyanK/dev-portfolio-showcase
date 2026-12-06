/** Caminho do desenho do mapa: uma linha calma que ganha um nó a cada problema escolhido. */
export function caminhoDoNo(quantidade: number): string {
  const n = Math.min(Math.max(quantidade, 0), 3);
  if (n === 0) return 'M20,110 L380,110';
  const centros = n === 1 ? [200] : n === 2 ? [140, 260] : [110, 200, 290];
  const raio = 26 + n * 9; // quanto mais nós, maior e mais embolado cada um
  let d = 'M20,110';
  for (const [i, cx] of centros.entries()) {
    d += ` L${cx - raio},110`;
    const voltas = 1 + n; // cada nó dá mais voltas quando há mais problemas
    for (let v = 0; v < voltas; v++) {
      const r = raio * (1 - v * 0.2), sobe = (i + v) % 2 === 0 ? -1 : 1, puxa = 12 * n * (v % 2 ? -1 : 1);
      d += ` C${cx - r},${110 + sobe * r * 1.5} ${cx + r + puxa},${110 + sobe * r * 1.5} ${cx + r * 0.3},110`;
      d += ` C${cx - r * 0.9},${110 - sobe * r * 1.3} ${cx + r * 1.1},${110 - sobe * r * 1.2 + puxa} ${cx + r},110`;
      if (v < voltas - 1) d += ` L${cx - r * 0.8},110`;
    }
  }
  return d + ' L380,110';
}

interface Props { quantidade: number; resolvido: boolean; cor: string }

/** O nó do mapa: cresce a cada problema marcado e se desfaz numa linha reta quando o resultado aparece. */
export function NoVisual({ quantidade, resolvido, cor }: Props) {
  const n = Math.min(quantidade, 3);
  const d = resolvido ? caminhoDoNo(0) : caminhoDoNo(n);
  const tensao = resolvido ? 0 : n;
  return (
    <svg className="no-visual" viewBox="0 0 400 220" role="img" data-nos={n} data-resolvido={resolvido}
      aria-label={resolvido ? 'A linha ficou reta: o nó foi desfeito.' : n === 0 ? 'Uma linha reta, ainda sem nós.' : `${n} ${n === 1 ? 'nó' : 'nós'} na linha.`}>
      <path key={`${n}-${resolvido}`} d={d} pathLength={1} fill="none" strokeLinecap="round" strokeLinejoin="round"
        stroke={resolvido ? cor : ['#0B1120', '#8A5A12', '#B4472B', '#C22F2F'][tensao]} strokeWidth={resolvido ? 3 : 2 + tensao * 0.5} />
      {resolvido && Array.from({ length: Math.max(n, 1) }, (_, i) => {
        const x = 200 + (i - (Math.max(n, 1) - 1) / 2) * 90;
        return (<g key={i} className="no-certo" style={{ ['--ordem' as string]: i }}><circle cx={x} cy={110} r={13} fill={cor} /><path d={`M${x - 6},110 l4,5 l8,-10`} fill="none" stroke="#FFFFFF" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" /></g>);
      })}
      <text x={200} y={206} textAnchor="middle" className="no-contagem">{resolvido ? 'nó desfeito' : n === 0 ? 'marque o que trava' : `${n} ${n === 1 ? 'nó' : 'nós'}`}</text>
    </svg>
  );
}
