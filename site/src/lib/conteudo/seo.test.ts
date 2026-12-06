import { expect, test } from 'vitest';
import { dadosEstruturados, META } from './seo';

test('cada página tem título e descrição próprios, nos tamanhos de busca', () => {
  const todos = Object.values(META);
  expect(new Set(todos.map(m => m.titulo)).size).toBe(todos.length);
  expect(new Set(todos.map(m => m.descricao)).size).toBe(todos.length);
  for (const m of todos) { expect(m.titulo.length).toBeLessThanOrEqual(60); expect(m.descricao.length).toBeGreaterThanOrEqual(70); expect(m.descricao.length).toBeLessThanOrEqual(160); }
});
test('os dados estruturados não inventam preço, nota nem cliente', () => {
  const texto = JSON.stringify(['home', 'agroflow', 'crm-os', 'church-manager', 'metodo'].map(p => dadosEstruturados(p as never)));
  expect(texto).not.toMatch(/price|rating|review|offers/i);
  expect(dadosEstruturados('crm-os')).toMatchObject({ '@type': 'SoftwareApplication', name: 'CRM OS', applicationCategory: 'BusinessApplication' });
  expect(dadosEstruturados('home')).toMatchObject({ '@type': 'Organization', name: 'KusterTech' });
});
