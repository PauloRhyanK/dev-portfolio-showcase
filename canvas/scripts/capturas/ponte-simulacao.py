"""Sobe o painel da Ponte em modo de simulação, como o teste do próprio repositório faz,
com os arquivos de estado numa pasta temporária (nada é escrito no repositório)."""
import json, os, sys
PC = os.path.expanduser('~/projects/churchmanager/apps/ponte/pc')
PASTA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dados')
sys.path.insert(0, PC)
os.environ.update({'PONTE_SIMULAR': '1', 'PONTE_CONFIG': os.path.join(PC, 'config.exemplo.yaml'), 'PONTE_SENHA': 'senha-de-teste',
                   'PONTE_CHAVE': 'chave-de-teste-com-mais-de-24-letras', 'PONTE_DADOS': PASTA, 'PONTE_HTTP': '1'})
import app as ponte
from ponte import simulados
ponte.CAMINHO_PONTEIRO = os.path.join(PASTA, '_ordem_atual.json')
ponte.CAMINHO_LOUVOR = os.path.join(PASTA, '_louvor_atual.json')
ponte.CAMINHO_MARCAS = os.path.join(PASTA, '_marcas_louvor.json')
with open(ponte.CAMINHO_MARCAS, 'w', encoding='utf-8') as arq:
    json.dump({}, arq)
ponte._config = ponte.carregar_config()
ponte._contexto = ponte.montar_contexto(ponte._config)
OBS, HOLYRICS = simulados.ObsSimulado(), simulados.HolyricsSimulado()
ponte._contexto['obs'] = ponte._contexto['obs_saude'] = OBS
ponte._contexto['holyrics'] = ponte._contexto['holyrics_saude'] = HOLYRICS
ponte._cues_por_id = ponte.indexar_cues(ponte._config)
ponte._ordens_por_id = ponte.indexar_ordens(ponte._config)
ponte._retomar_ordem(ponte._config)
ponte._estado['obs'] = ponte._ler_estado_obs()
ponte._estado['holyrics'] = ponte._ler_estado_holyrics()
ponte._ao_vivo['valor'] = ponte._montar_ao_vivo()
if len(sys.argv) > 1 and sys.argv[1] == 'retrato':
    r = ponte.app.test_client().get('/api/painel').get_json()
    print(json.dumps({k: (v if not isinstance(v, (dict, list)) else '...') for k, v in r.items()}, ensure_ascii=False)[:700])
    print('ORDEM', json.dumps(r.get('ordem'), ensure_ascii=False)[:900])
else:
    ponte.app.run(host='127.0.0.1', port=5388, debug=False, use_reloader=False)
