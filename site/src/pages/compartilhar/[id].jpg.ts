import type { APIRoute } from 'astro';
import { join } from 'node:path';
import sharp from 'sharp';
import { PRODUTOS, type IdProduto } from '../../lib/conteudo/produtos';

// O cartão que aparece quando um link do site é compartilhado (1200 × 630).
// É montado aqui, e não recortado da captura, para o aviso de dados demonstrativos ir dentro da imagem.

const TELA_DE_CAPA: Record<IdProduto, string> = { agroflow: 'pedidos', 'crm-os': 'funil', 'church-manager': 'ponte-ao-vivo' };
const LARGURA = 1200, ALTURA = 630, TELA_L = 660, TELA_A = 380, TELA_X = 480, TELA_Y = 110;
const escapar = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function getStaticPaths() {
  return ['kustertech', ...Object.keys(PRODUTOS)].map(id => ({ params: { id } }));
}

export const GET: APIRoute = async ({ params }) => {
  const produto = PRODUTOS[(params.id === 'kustertech' ? 'agroflow' : params.id) as IdProduto];
  const daCasa = params.id === 'kustertech';
  const tela = produto.telas.find(t => t.id === TELA_DE_CAPA[produto.id])!;
  const arquivo = join(process.cwd(), 'src/assets', tela.src!); // o build roda na pasta do site
  // Só a parte de cima da tela, com os cantos arredondados.
  const cantos = Buffer.from(`<svg width="${TELA_L}" height="${TELA_A}"><rect width="${TELA_L}" height="${TELA_A}" rx="14"/></svg>`);
  const captura = await sharp(arquivo).resize(TELA_L, TELA_A, { fit: 'cover', position: 'left top' }).composite([{ input: cantos, blend: 'dest-in' }]).png().toBuffer();
  const titulo = daCasa ? ['O complexo,', 'naturalmente', 'simples.'] : produto.promessa.split(' ').reduce<string[]>((linhas, palavra) => {
    const ultima = linhas[linhas.length - 1];
    if (ultima !== undefined && (ultima + ' ' + palavra).length <= 13) linhas[linhas.length - 1] = `${ultima} ${palavra}`; else linhas.push(palavra);
    return linhas;
  }, []);
  const texto = Buffer.from(`<svg width="${LARGURA}" height="${ALTURA}" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica, Arial, sans-serif">
    <text x="64" y="92" font-size="30" fill="#F5F7FA">Kuster<tspan fill="#5B8FF9">Tech</tspan></text>
    ${daCasa ? '' : `<text x="64" y="206" font-size="28" fill="${produto.corClara}">${escapar(produto.nome)}</text>`}
    ${titulo.map((linha, i) => `<text x="64" y="${(daCasa ? 230 : 272) + i * 62}" font-size="54" font-weight="300" fill="#F5F7FA">${escapar(linha)}</text>`).join('')}
    <rect x="${TELA_X}" y="${TELA_Y + TELA_A + 22}" width="258" height="36" rx="18" fill="#C8F5E0"/>
    <text x="${TELA_X + 129}" y="${TELA_Y + TELA_A + 46}" font-size="16" letter-spacing="1.5" text-anchor="middle" fill="#0B1120">DADOS DEMONSTRATIVOS</text>
    <text x="${TELA_X + 276}" y="${TELA_Y + TELA_A + 46}" font-size="16" letter-spacing="1.5" fill="#9FB0CC">${escapar(`${produto.nome} · ${tela.nome}`.toUpperCase())}</text>
  </svg>`);
  const cartao = await sharp({ create: { width: LARGURA, height: ALTURA, channels: 3, background: '#0B1120' } })
    .composite([{ input: captura, left: TELA_X, top: TELA_Y }, { input: texto, left: 0, top: 0 }])
    .jpeg({ quality: 84 }).toBuffer();
  return new Response(new Uint8Array(cartao), { headers: { 'content-type': 'image/jpeg' } });
};
