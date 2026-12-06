import { forma, interpolar, type Forma, type Ponto } from './formas';

export interface Marco { em: number; forma: Forma }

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
