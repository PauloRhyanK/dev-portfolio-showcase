import { PAGINAS } from '../lib/conteudo/site';
import { ESCALA, PRANCHAS } from './pranchas';

test('toda página tem prancha de computador e de celular', () => {
  for (const p of PAGINAS) for (const largura of [1440, 390])
    expect(PRANCHAS.some(x => x.grupo === 'Páginas' && x.src === `/p/${p.id}` && x.largura === largura)).toBe(true);
});
test('o storyboard do fio tem um quadro por marco da trilha', () => {
  expect(PRANCHAS.filter(p => p.grupo === 'Storyboard do fio').map(p => p.src))
    .toEqual([0, 0.2, 0.34, 0.46, 0.56, 0.66, 0.78, 1].map(k => `/p/home?progresso=${k}`));
});
test('os seis estados do mapa têm prancha de computador e de celular', () => {
  for (const e of ['passo1', 'passo2', 'passo3', 'resultado-produto', 'resultado-porta', 'envio-falhou'])
    expect(PRANCHAS.filter(p => p.src === `/p/mapa?estado=${e}`)).toHaveLength(2);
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
