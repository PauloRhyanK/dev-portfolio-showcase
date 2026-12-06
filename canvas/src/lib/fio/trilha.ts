import { forma, interpolar, type Forma, type Ponto } from './formas';

export interface Marco { em: number; forma: Forma }

export const TRILHA_HOME: Marco[] = [
  { em: 0, forma: 'emaranhado' },
  { em: 0.2, forma: 'emaranhado' },
  { em: 0.34, forma: 'linha' },
  { em: 0.46, forma: 'rota' },
  { em: 0.56, forma: 'etapas' },
  { em: 0.66, forma: 'roda' },
  { em: 0.78, forma: 'linha' },
  { em: 1, forma: 'linha' },
];

const suavizar = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

export function quadro(trilha: Marco[], progresso: number): Ponto[] {
  const p = Math.min(Math.max(progresso, trilha[0].em), trilha[trilha.length - 1].em);
  for (let i = trilha.length - 1; i >= 0; i--) {
    if (p >= trilha[i].em) {
      const a = trilha[i], b = trilha[i + 1];
      if (!b) return forma(a.forma);
      return interpolar(forma(a.forma), forma(b.forma), suavizar((p - a.em) / (b.em - a.em)));
    }
  }
  return forma(trilha[0].forma);
}

export function corEm(progresso: number): string {
  if (progresso >= 0.4 && progresso < 0.51) return '#157A54';
  if (progresso >= 0.51 && progresso < 0.61) return '#1D5FA6';
  if (progresso >= 0.61 && progresso < 0.72) return '#B8791A';
  return '#0F2420';
}
