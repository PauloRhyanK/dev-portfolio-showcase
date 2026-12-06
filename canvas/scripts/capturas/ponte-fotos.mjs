// Captura o painel da Ponte no modo de simulação do próprio repositório.
// Os títulos de música do exemplo são trocados por títulos fictícios.
import { chromium } from '@playwright/test';
const destino = process.argv[2];
const TROCAS = [[/AVANTE/gi, 'Canção da Manhã'], [/SOU GRATO POR SEU AMOR/gi, 'Graça que Alcança'], [/ACLAME AO SENHOR/gi, 'Teu Nome é Abrigo'], [/Bondade de Deus/gi, 'Rio de Paz']];
const trocar = (p) => p.evaluate((trocas) => {
  const anda = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const nos = []; while (anda.nextNode()) nos.push(anda.currentNode);
  for (const n of nos) { let t = n.textContent; for (const [fonte, para] of trocas) t = t.replace(new RegExp(fonte, 'gi'), para); if (t !== n.textContent) n.textContent = t; }
  return document.body.innerText.replace(/\s+/g, ' ').slice(0, 700);
}, TROCAS.map(([r, para]) => [r.source, para]));
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5, locale: 'pt-BR' });
const p = await ctx.newPage();
await p.goto('http://127.0.0.1:5388/'); await p.waitForTimeout(2500);
await p.getByRole('button', { name: /Começar: Pré-culto/ }).click().catch(() => {}); await p.waitForTimeout(1500);
await p.getByText('Louvor', { exact: true }).first().click().catch(() => {}); await p.waitForTimeout(2500);
console.log('PAINEL', await trocar(p));
await p.screenshot({ path: `${destino}/ponte-ao-vivo.jpg`, type: 'jpeg', quality: 82 });
const q = await ctx.newPage();
await q.goto('http://127.0.0.1:5388/estudio'); await q.waitForTimeout(2500); await trocar(q);
await q.screenshot({ path: `${destino}/ponte-estudio-de-luz.jpg`, type: 'jpeg', quality: 82 });
await b.close();
