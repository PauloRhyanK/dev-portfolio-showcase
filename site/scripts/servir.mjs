// Serve a pasta dist/ como um servidor estático comum faria: índice por pasta e 404.html com status 404.
// Existe para os testes: `astro preview` vai para segundo plano quando não há terminal, e o Playwright precisa de um processo que fique de pé.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createGzip } from 'node:zlib';

const RAIZ = fileURLToPath(new URL('../dist', import.meta.url));
const PORTA = Number(process.argv[2] ?? 4331);
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };
const COMPRIMIVEIS = new Set(['.html', '.css', '.js', '.mjs', '.json', '.xml', '.txt', '.svg']);

function achar(caminho) {
  const limpo = normalize(decodeURIComponent(caminho)).replace(/^(\.\.[/\\])+/, '');
  for (const candidato of [limpo, join(limpo, 'index.html'), `${limpo}.html`]) {
    const arquivo = join(RAIZ, candidato);
    if (arquivo.startsWith(RAIZ) && existsSync(arquivo) && statSync(arquivo).isFile()) return arquivo;
  }
  return null;
}

createServer((pedido, resposta) => {
  const { pathname } = new URL(pedido.url, 'http://localhost');
  const arquivo = achar(pathname);
  const alvo = arquivo ?? join(RAIZ, '404.html');
  if (!existsSync(alvo)) { resposta.writeHead(404).end('Não encontrado'); return; }
  const cabecalhos = { 'content-type': TIPOS[extname(alvo)] ?? 'application/octet-stream', 'cache-control': 'no-cache' };
  // Texto vai comprimido, como em qualquer hospedagem: sem isso a medição de velocidade não vale para o site no ar.
  const comprimir = COMPRIMIVEIS.has(extname(alvo)) && /\bgzip\b/.test(String(pedido.headers['accept-encoding'] ?? ''));
  if (comprimir) cabecalhos['content-encoding'] = 'gzip';
  resposta.writeHead(arquivo ? 200 : 404, cabecalhos);
  if (comprimir) createReadStream(alvo).pipe(createGzip()).pipe(resposta); else createReadStream(alvo).pipe(resposta);
}).listen(PORTA, () => console.log(`dist/ em http://localhost:${PORTA}`));
