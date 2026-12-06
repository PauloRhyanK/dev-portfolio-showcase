import { gravar, ler } from './guardar';

beforeEach(() => { vi.restoreAllMocks(); localStorage.clear(); });

test('gravar e ler devolvem as respostas', () => { gravar({ tipo: 'crm', nos: ['metas'] }); expect(ler()).toEqual({ tipo: 'crm', nos: ['metas'] }); });
test('sem nada gravado devolve vazio', () => expect(ler()).toEqual({}));
test('JSON corrompido devolve vazio', () => { localStorage.setItem('kt.mapa.v1', '{nao'); expect(ler()).toEqual({}); });
test('armazenamento bloqueado não lança', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('bloqueado'); });
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('bloqueado'); });
  expect(ler()).toEqual({}); expect(() => gravar({ tipo: 'agro' })).not.toThrow();
});
test('valor de tipo desconhecido é descartado', () => { localStorage.setItem('kt.mapa.v1', '{"tipo":"banco","nos":"x"}'); expect(ler()).toEqual({}); });
test('nós que não pertencem ao tipo gravado são descartados', () => {
  localStorage.setItem('kt.mapa.v1', '{"tipo":"agro","nos":["compra","checkin",7]}');
  expect(ler()).toEqual({ tipo: 'agro', nos: ['compra'] });
});
