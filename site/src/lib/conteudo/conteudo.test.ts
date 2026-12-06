import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { NOS } from '../mapa/nos';
import { PAGINAS } from './site';
import { PRODUTOS } from './produtos';

const TODOS = Object.values(PRODUTOS);

test('são as sete páginas da spec', () => {
  expect(PAGINAS.map(p => p.id)).toEqual(['home', 'agroflow', 'crm-os', 'church-manager', 'metodo', 'mapa', 'privacidade']);
});
test('a home tem os oito trechos, na ordem', () => {
  const home = PAGINAS.find(p => p.id === 'home')!;
  expect(home.secoes.map(s => s.id)).toEqual(['emaranhado', 'nos', 'primeiro-fio', 'tres-provas', 'em-comum', 'como-nasce', 'depois-da-entrega', 'seu-fio']);
});
test('cada página de produto tem os seis blocos', () => {
  for (const id of ['agroflow', 'crm-os', 'church-manager'])
    expect(PAGINAS.find(p => p.id === id)!.secoes.map(s => s.id)).toEqual(['promessa', 'no', 'demonstracao', 'hoje-e-a-caminho', 'implantacao', 'conversa']);
});
test('promessas dos produtos', () => {
  expect(PRODUTOS.agroflow.promessa).toBe('Da conversa à carga');
  expect(PRODUTOS['crm-os'].promessa).toBe('Clareza para cada decisão');
  expect(PRODUTOS['church-manager'].promessa).toBe('Da inscrição ao culto');
});
test('todo produto diz para quem é, o que faz e cita quatro funções', () => {
  for (const p of TODOS) {
    expect(p.paraQuem).toMatch(/^Para /);
    expect(p.descricao.length).toBeGreaterThan(40);
    expect(p.destaques).toHaveLength(4);
    expect(p.funcoes.length).toBeGreaterThanOrEqual(6);
    for (const f of p.funcoes) expect(f.split(' ').length, f).toBeLessThanOrEqual(4); // poucas palavras: a página é para bater o olho
  }
});
test('nenhum texto usa palavra proibida, cita cliente ou diz que o produto roda em empresas', () => {
  const tudo = JSON.stringify([PAGINAS, PRODUTOS, NOS]).toLowerCase();
  for (const p of ['extraordin', 'soluções', 'inovador', 'cais', 'l&t', 'paraíso', 'em operação', 'empresas reais', 'nossos clientes'])
    expect(tudo, p).not.toContain(p);
});
test('CRM OS não menciona IA', () => {
  expect(JSON.stringify(PRODUTOS['crm-os'])).not.toMatch(/\bIA\b|intelig[êe]ncia artificial/i);
});
test('toda tela do modo demonstração tem a captura no lugar', () => {
  for (const p of TODOS) {
    expect(p.telas.length).toBeGreaterThanOrEqual(4);
    expect(new Set(p.telas.map(t => t.id)).size).toBe(p.telas.length);
    for (const t of p.telas.filter(t => t.src)) {
      expect(existsSync(join(process.cwd(), 'src/assets', t.src!)), t.src).toBe(true);
      expect(t.largura! > 0 && t.altura! > 0).toBe(true);
    }
  }
});
test('só o AgroFlow tem tela interativa, e ela vem primeiro', () => {
  expect(PRODUTOS.agroflow.telas[0].src).toBeUndefined();
  for (const p of TODOS) expect(p.telas.slice(1).every(t => Boolean(t.src))).toBe(true);
});
test('telas de funções que ainda não existem levam o aviso', () => {
  const avisadas = PRODUTOS.agroflow.telas.filter(t => t.emDesenvolvimento).map(t => t.id);
  expect(avisadas).toEqual(['visao-do-dia', 'suprimentos', 'roteirizacao', 'portal-do-cliente']);
});
