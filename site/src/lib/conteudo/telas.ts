import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import type { Tela } from './produtos';

const ARQUIVOS = import.meta.glob<{ default: ImageMetadata }>('../../assets/telas/**/*.{jpg,webp,png}', { eager: true });

export interface ImagemDaTela { src: string; srcset: string; largura: number; altura: number }

/** A captura de uma tela, convertida para WebP em quatro larguras (as duas menores são as do celular). `maior` limita a maior largura gerada. */
export async function imagemDaTela(tela: Tela, maior = 1600): Promise<ImagemDaTela> {
  const arquivo = ARQUIVOS[`../../assets${tela.src}`];
  if (!arquivo) throw new Error(`A tela "${tela.id}" aponta para ${tela.src}, que não existe em src/assets.`);
  const original = arquivo.default;
  const larguras = [480, 720, 1080, 1600].filter(l => l <= Math.min(maior, original.width));
  const imagem = await getImage({ src: original, format: 'webp', quality: 72, widths: larguras.length ? larguras : [original.width] });
  return { src: imagem.src, srcset: imagem.srcSet.attribute, largura: original.width, altura: original.height };
}
