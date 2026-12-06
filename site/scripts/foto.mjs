import { chromium } from '@playwright/test';
const [,, rota, nome, largura = '1440', altura = '900'] = process.argv;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +largura, height: +altura }, reducedMotion: 'reduce' });
await p.goto('http://localhost:4331' + rota, { waitUntil: 'networkidle' });
await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } scrollTo(0, 0); });
await p.waitForTimeout(400);
await p.screenshot({ path: nome, fullPage: true });
await b.close();
