import { PAGINAS } from './site';
import { ROTEIROS } from '../../demos/roteiros';
import { NOS } from '../mapa/nos';
import { PRODUTOS } from './produtos';

test('são as sete páginas da spec', () => {
  expect(PAGINAS.map(p => p.id)).toEqual(['home', 'agroflow', 'crm-os', 'church-manager', 'metodo', 'mapa', 'privacidade']);
});
test('a home tem os oito trechos da spec, na ordem', () => {
  const home = PAGINAS.find(p => p.id === 'home')!;
  expect(home.secoes.map(s => s.id)).toEqual(['emaranhado', 'nos', 'primeiro-fio', 'tres-provas', 'em-operacao', 'como-nasce', 'depois-da-entrega', 'seu-fio']);
});
test('cada página de produto tem os sete blocos do esqueleto comum', () => {
  for (const id of ['agroflow', 'crm-os', 'church-manager'])
    expect(PAGINAS.find(p => p.id === id)!.secoes.map(s => s.id)).toEqual(['promessa', 'no', 'demonstracao', 'hoje-e-a-caminho', 'implantacao', 'fatos', 'conversa']);
});
test('promessas conforme a spec', () => {
  expect(PRODUTOS.agroflow.promessa).toBe('Da conversa à carga');
  expect(PRODUTOS['crm-os'].promessa).toBe('Clareza para cada decisão');
  expect(PRODUTOS['church-manager'].promessa).toBe('Da inscrição ao culto');
});
test('nenhum texto usa palavra proibida nem cita cliente', () => {
  const tudo = JSON.stringify([PAGINAS, PRODUTOS]).toLowerCase();
  for (const p of ['extraordin', 'soluções', 'inovador', 'cais', 'l&t', 'paraíso']) expect(tudo).not.toContain(p);
});
test('CRM OS não menciona IA', () => {
  expect(JSON.stringify(PRODUTOS['crm-os'])).not.toMatch(/\bIA\b|intelig[êe]ncia artificial/i);
});
test('AgroFlow publica os dois percentuais', () => {
  expect(PRODUTOS.agroflow.fatos.join(' ')).toMatch(/70%/);
  expect(PRODUTOS.agroflow.fatos.join(' ')).toMatch(/100%/);
});

test('nós e roteiros também não usam palavra proibida nem citam cliente', () => {
  const tudo = JSON.stringify([NOS, ROTEIROS]).toLowerCase();
  for (const p of ['extraordin', 'soluções', 'inovador', 'cais', 'l&t', 'paraíso']) expect(tudo).not.toContain(p);
});
test('nenhum texto afirma além da seção 4 da spec', () => {
  expect(JSON.stringify(PRODUTOS['crm-os'])).not.toMatch(/pagamento|diário/);
  expect(PRODUTOS['crm-os'].hoje).toContain('Vendas');
  expect(JSON.stringify(PRODUTOS.agroflow.fatos)).not.toMatch(/6 de dezembro/);
  expect(JSON.stringify(NOS)).not.toMatch(/cobrança"/);
  expect(JSON.stringify(ROTEIROS)).not.toMatch(/padrão da igreja|meta do dia/i);
});
