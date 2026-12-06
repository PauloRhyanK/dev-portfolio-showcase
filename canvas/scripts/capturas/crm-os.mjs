// Captura as telas do front do CRM (CAISv2/front, com os dados de exemplo do próprio repositório)
// e troca a marca do cliente pelo nome do produto, para não citar a empresa.
import { chromium } from '@playwright/test';
const destino = process.argv[2];
const T = '01a1a1ec-9980-';
const so = process.argv[3]; const telas = [
  ['hoje', `/t/${T}7386-8390-0be0589e3742?v=${T}7549-ba70-b8e3a5da0a8f&cenario=hoje_certo`],
  ['funil', `/t/${T}72ec-af85-4fedd8eff855?v=${T}77b6-b064-ba61a68d2856&cenario=funil-quadro_certo`],
  ['lista', `/t/${T}72ec-af85-4fedd8eff855?v=${T}787a-b1a0-4ed37913ec04&cenario=funil-listas_certo`],
  ['ficha', `/t/${T}71c2-9b6c-5dea36c8c3ed?v=${T}73df-9a3e-f1598caf287a&f=${T}7000-8000-0000000f0101&cenario=pessoas_certo`],
  ['resultados', `/t/${T}7393-b008-ff49bf596377?cenario=analises_certo`],
  ['conversao', `/t/${T}78e4-a0ed-9f7831d0e95c?cenario=analises_certo`],
  ['pos-venda', `/t/${T}7f10-a28f-0df6e4f351bb?v=${T}72e2-b663-de2d763882ec&cenario=pos-venda_certo`],
  ['tv', `/t/${T}78a2-af02-d3336a1877a8?v=${T}7aa5-8bb1-579679ac8b58&cenario=tv_na_sala`],
];
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5, locale: 'pt-BR', timezoneId: 'America/Sao_Paulo', reducedMotion: 'reduce' });
for (const [nome, rota] of telas.filter(t => !so || t[0] === so)) {
  const p = await ctx.newPage();
  await p.clock.setFixedTime(new Date('2026-11-03T12:00:00-03:00'));
  await p.goto('http://localhost:4177' + rota);
  await p.waitForLoadState('networkidle').catch(() => {});
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  if (nome === 'tv') { await p.getByText('Sala de vendas', { exact: true }).click(); await p.waitForTimeout(1500); }
  const restou = await p.evaluate(() => {
    // Marca do cliente: o primeiro logotipo vira o nome do produto, os demais saem.
    let primeiro = true;
    for (const img of document.querySelectorAll('img')) if (/cais/i.test(img.alt + img.src)) {
      if (!primeiro) { img.remove(); continue; }
      primeiro = false;
      const nome = document.createElement('span');
      nome.textContent = 'CRM OS';
      nome.style.cssText = 'font: 600 26px/1 "General Sans", system-ui, sans-serif; letter-spacing: -0.02em; color: inherit; display: block; padding: 18px 8px;';
      img.replaceWith(nome);
    }
    // Nenhum nome, telefone ou empresa que possa ser de verdade: tudo vira fictício, mantendo as iniciais dos avatares.
    const TROCAS = [
      [/cais investimentos/gi, 'CRM OS'], [/\bN[ºo] CAIS\b/g, 'Nº'], [/\bCAIS\b/g, 'CRM OS'],
      [/\bWallan\b/g, 'Wagner'], [/\bDarliene\b/g, 'Daniela'], [/\bThiago\b/g, 'Thales'], [/\bGustavo\b/g, 'Guilherme'], [/\bRafael\b/g, 'Ramon'],
      [/\bLucas\b/g, 'Leandro'], [/\bRenata\b/g, 'Regina'], [/\bCláudia\b/g, 'Clarice'], [/\bMarcos\b/g, 'Mateus'],
      [/\(?\d{2}\)?\s?9\d{4}-?\d{4}/g, '(27) 90000-0000'], [/\bConta BTG\b/g, 'Conta no banco'], [/\bBTG\b/g, 'banco'], [/\bRodobens\b/g, 'da administradora'],
    ];
    const anda = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nos = []; while (anda.nextNode()) nos.push(anda.currentNode);
    for (const n of nos) { let t = n.textContent; for (const [de, para] of TROCAS) t = t.replace(de, para); if (t !== n.textContent) n.textContent = t; }
    for (const el of document.querySelectorAll('[aria-label],[title],[placeholder]')) for (const attr of ['aria-label', 'title']) { const v = el.getAttribute(attr); if (v) { let t = v; for (const [de, para] of TROCAS) t = t.replace(de, para); if (t !== v) el.setAttribute(attr, t); } }
    return /\bcais\b|wallan|darliene|rodobens|\bbtg\b|99616/i.test(document.body.innerText);
  });
  await p.waitForTimeout(150);
  await p.screenshot({ path: `${destino}/${nome}.jpg`, type: 'jpeg', quality: 82 });
  console.log(nome, restou ? 'AINDA TEM DADO A TROCAR' : 'limpa');
  await p.close();
}
await b.close();
