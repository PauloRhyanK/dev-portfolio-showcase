import { PAGINAS } from '@site/lib/conteudo/site';
import { BASE_DO_SITE, ESCALA, MARCOS_DO_FIO, PRANCHAS } from './pranchas';

test('as pranchas de página mostram o site, não uma cópia dentro do canvas', () => {
  expect(BASE_DO_SITE).toBe('http://localhost:4331');
  expect(PRANCHAS.filter(p => p.grupo === 'Páginas' && p.largura === 1440).map(p => p.src))
    .toEqual(['/', '/agroflow', '/crm-os', '/church-manager', '/metodo', '/mapa', '/privacidade'].map(r => `${BASE_DO_SITE}${r}`));
  expect(PRANCHAS.filter(p => p.src?.includes('/p/')).map(p => p.id)).toEqual(['sistema-visual-computador', 'sistema-visual-celular']); // só o sistema visual é do canvas
});
test('toda página tem prancha de computador e de celular', () => {
  for (const p of PAGINAS) for (const largura of [1440, 390])
    expect(PRANCHAS.some(x => x.grupo === 'Páginas' && x.src === `${BASE_DO_SITE}${p.rota}` && x.largura === largura)).toBe(true);
});
test('o storyboard do fio mostra o trecho "o primeiro fio" do emaranhado à linha', () => {
  expect(MARCOS_DO_FIO[0]).toBe(0); expect(MARCOS_DO_FIO.at(-1)).toBe(1);
  expect(PRANCHAS.filter(p => p.grupo === 'Storyboard do fio').map(p => p.src))
    .toEqual(MARCOS_DO_FIO.map(k => `${BASE_DO_SITE}/?progresso=${k}#primeiro-fio`));
});
test('os seis estados do mapa têm prancha de computador e de celular', () => {
  for (const e of ['passo1', 'passo2', 'passo3', 'resultado-produto', 'resultado-porta', 'envio-falhou'])
    expect(PRANCHAS.filter(p => p.src === `${BASE_DO_SITE}/mapa?estado=${e}`)).toHaveLength(2);
});
test('os seis grupos existem', () => {
  expect([...new Set(PRANCHAS.map(p => p.grupo))].sort()).toEqual(['Estados do mapa', 'Fluxo de conversão', 'Mapa do site', 'Páginas', 'Sistema visual', 'Storyboard do fio']);
});
test('pranchas não se sobrepõem', () => {
  const r = PRANCHAS.map(p => ({ id: p.id, x1: p.x, y1: p.y, x2: p.x + p.largura * ESCALA, y2: p.y + p.altura * ESCALA }));
  for (const a of r) for (const b of r) if (a.id < b.id)
    expect(a.x2 <= b.x1 || b.x2 <= a.x1 || a.y2 <= b.y1 || b.y2 <= a.y1, `${a.id} × ${b.id}`).toBe(true);
});
test('ids únicos', () => expect(new Set(PRANCHAS.map(p => p.id)).size).toBe(PRANCHAS.length));
