import { ALTURA, LARGURA, caminhoSvg, transpor } from './formas';
import { quadro, type Marco } from './trilha';

interface Props { trilha: Marco[]; progresso: number; cor: string; vertical: boolean; className?: string }

export function Fio({ trilha, progresso, cor, vertical, className = 'fio' }: Props) {
  const pontos = quadro(trilha, progresso);
  return (
    <svg
      className={className}
      aria-hidden="true"
      data-progresso={String(Math.round(progresso * 100) / 100)}
      viewBox={vertical ? `0 0 ${ALTURA} ${LARGURA}` : `0 0 ${LARGURA} ${ALTURA}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <path d={caminhoSvg(vertical ? transpor(pontos) : pontos)} fill="none" stroke={cor} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
