import { PAGINAS } from '@site/lib/conteudo/site';

/** Onde o site (pasta `site/`) está rodando. As pranchas de página mostram o site de verdade, não uma cópia. */
export const BASE_DO_SITE: string = import.meta.env.VITE_SITE_URL ?? 'http://localhost:4331';

export type Grupo = 'Mapa do site' | 'Páginas' | 'Storyboard do fio' | 'Estados do mapa' | 'Fluxo de conversão' | 'Sistema visual';

export interface DefPrancha {
  id: string;
  grupo: Grupo;
  titulo: string;
  /** Endereço mostrado na prancha: uma página do site ou a prancha de sistema visual do canvas. Sem `src`, a prancha tem desenho próprio. */
  src?: string;
  largura: 1440 | 390;
  altura: number;
  x: number;
  y: number;
}

/** Redução aplicada às pranchas dentro do quadro. */
export const ESCALA = 0.4;
const PASSO = 800; // espaço horizontal de um par computador + celular
const CELULAR_X = 596;

export const LINHAS: Record<Grupo, { x: number; y: number }> = {
  'Mapa do site': { x: 0, y: 0 },
  'Fluxo de conversão': { x: PASSO, y: 0 },
  'Sistema visual': { x: PASSO * 2, y: 0 },
  'Páginas': { x: 0, y: 620 },
  'Storyboard do fio': { x: 0, y: 1500 },
  'Estados do mapa': { x: 0, y: 2060 },
};

/** Pontos do trecho "o primeiro fio" mostrados no storyboard: do emaranhado à linha. */
export const MARCOS_DO_FIO = [0, 0.25, 0.5, 0.75, 1];

const ESTADOS: [string, string][] = [
  ['passo1', 'Passo 1: tipo de empresa'],
  ['passo2', 'Passo 2: os nós'],
  ['passo3', 'Passo 3: tamanho'],
  ['resultado-produto', 'Resultado: produto indicado'],
  ['resultado-porta', 'Resultado: porta seletiva'],
  ['envio-falhou', 'Envio com falha no registro'],
];

function par(grupo: Grupo, id: string, titulo: string, src: string, i: number): DefPrancha[] {
  const o = LINHAS[grupo];
  return [
    { id: `${id}-computador`, grupo, titulo, src, largura: 1440, altura: 900, x: o.x + i * PASSO, y: o.y },
    { id: `${id}-celular`, grupo, titulo, src, largura: 390, altura: 844, x: o.x + i * PASSO + CELULAR_X, y: o.y },
  ];
}

export const PRANCHAS: DefPrancha[] = [
  { id: 'mapa-do-site', grupo: 'Mapa do site', titulo: 'Mapa do site', largura: 1440, altura: 900, ...LINHAS['Mapa do site'] },
  { id: 'fluxo-de-conversao', grupo: 'Fluxo de conversão', titulo: 'Fluxo de conversão', largura: 1440, altura: 900, ...LINHAS['Fluxo de conversão'] },
  ...par('Sistema visual', 'sistema-visual', 'Sistema visual', '/p/sistema-visual', 0),
  ...PAGINAS.flatMap((p, i) => par('Páginas', `pagina-${p.id}`, p.titulo, `${BASE_DO_SITE}${p.rota}`, i)),
  ...MARCOS_DO_FIO.map((k, i): DefPrancha => ({
    id: `fio-${i}`, grupo: 'Storyboard do fio', titulo: `O primeiro fio em ${Math.round(k * 100)}%`, src: `${BASE_DO_SITE}/?progresso=${k}#primeiro-fio`,
    largura: 1440, altura: 900, x: LINHAS['Storyboard do fio'].x + i * 600, y: LINHAS['Storyboard do fio'].y,
  })),
  ...ESTADOS.flatMap(([estado, titulo], i) => par('Estados do mapa', `mapa-${estado}`, titulo, `${BASE_DO_SITE}/mapa?estado=${estado}`, i)),
];
