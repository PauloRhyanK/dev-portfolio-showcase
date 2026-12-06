# Resume os relatórios do Lighthouse: tempos, o elemento da maior pintura e os arquivos mais pesados.
import glob, json, sys
vistos = set()
for f in sorted(glob.glob('.lighthouseci/relatorios/*.json'), reverse=True):
    if 'manifest' in f: continue
    d = json.load(open(f)); a = d['audits']; u = d['finalUrl']
    if u in vistos: continue
    vistos.add(u)
    v = lambda k: round(a[k]['numericValue'])
    print(u, 'FCP', v('first-contentful-paint'), 'LCP', v('largest-contentful-paint'), 'TBT', v('total-blocking-time'), 'CLS', round(a['cumulative-layout-shift']['numericValue'], 3), 'TTFB', v('server-response-time'))
    for it in a.get('lcp-breakdown-insight', {}).get('details', {}).get('items', []):
        if it.get('type') == 'node': print('  LCP:', it.get('selector'), it.get('boundingRect', {}).get('width'), 'x', it.get('boundingRect', {}).get('height'))
        else: print('  ', [(s['subpart'], round(s['duration'])) for s in it.get('items', [])])
    if '-v' in sys.argv:
        reqs = a['network-requests']['details']['items']
        print('  pedidos', len(reqs), 'bytes', sum(r.get('transferSize', 0) for r in reqs))
        for r in sorted(reqs, key=lambda r: r.get('networkRequestTime', 0))[:14]: print('   ', round(r.get('networkRequestTime', 0)), round(r.get('networkEndTime', 0)), r['transferSize'], r.get('resourceType'), r.get('priority'), r['url'][-50:])
