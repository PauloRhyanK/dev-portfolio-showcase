import { PEDIDO_INICIAL } from './exemplo';
import { reduzir, totalPorProduto } from './maquina';

test('não confirma com dúvida aberta', () => expect(reduzir(PEDIDO_INICIAL, { tipo: 'confirmar' })).toEqual(PEDIDO_INICIAL));
test('resolver a dúvida grava a quantidade e marca conferido', () => {
  const e = reduzir(PEDIDO_INICIAL, { tipo: 'resolver', indice: 4, quantidade: 6 });
  expect(e.linhas[4]).toMatchObject({ quantidade: 6, situacao: 'conferido' });
  expect(PEDIDO_INICIAL.linhas[4].situacao).toBe('duvida');
});
test('resolver com quantidade zero, negativa ou índice inexistente não muda nada', () => {
  for (const a of [{ indice: 4, quantidade: 0 }, { indice: 4, quantidade: -2 }, { indice: 9, quantidade: 3 }])
    expect(reduzir(PEDIDO_INICIAL, { tipo: 'resolver', ...a })).toEqual(PEDIDO_INICIAL);
});
test('só envia depois de confirmar', () => {
  const resolvido = reduzir(PEDIDO_INICIAL, { tipo: 'resolver', indice: 4, quantidade: 6 });
  expect(reduzir(resolvido, { tipo: 'enviar' }).fase).toBe('conferindo');
  expect(reduzir(reduzir(resolvido, { tipo: 'confirmar' }), { tipo: 'enviar' }).fase).toBe('enviado');
});
test('depois de confirmado, o pedido não muda mais', () => {
  const confirmado = reduzir(reduzir(PEDIDO_INICIAL, { tipo: 'resolver', indice: 4, quantidade: 6 }), { tipo: 'confirmar' });
  expect(reduzir(confirmado, { tipo: 'resolver', indice: 0, quantidade: 99 })).toEqual(confirmado);
});
test('total por produto soma linhas do mesmo produto e unidade', () => {
  expect(totalPorProduto([{ produto: 'couve', quantidade: 6, unidade: 'cx', situacao: 'conferido' }, { produto: 'couve', quantidade: 2, unidade: 'cx', situacao: 'conferido' }]))
    .toEqual([{ produto: 'couve', quantidade: 8, unidade: 'cx' }]);
});
