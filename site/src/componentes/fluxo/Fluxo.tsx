import { useRef } from 'react';
import { CARTAO, MARGEM, caixaDe, meioDe, rota, tamanho, type Aresta, type Faixa, type No } from './geometria';
import { usarEntrada } from './usarEntrada';
import './fluxo.css';

interface Props { nos: No[]; arestas: Aresta[]; faixas?: Faixa[]; descricao: string; id: string }

/** Um dos dois desenhos do fluxo: da esquerda para a direita, ou de cima para baixo em telas estreitas. */
function Desenho({ nos, arestas, faixas, descricao, id, vertical, comPontos }: Props & { faixas: Faixa[]; vertical: boolean; comPontos: boolean }) {
  const { largura, altura } = tamanho(nos, vertical);
  const caixas = new Map(nos.map(n => [n.id, caixaDe(n, vertical)]));
  const baixo = altura - MARGEM.base * 0.5;
  const caminhos = arestas.map(a => ({ ...a, d: rota(caixas.get(a.de)!, caixas.get(a.para)!, vertical, baixo) }));
  return (
    <svg className={vertical ? 'so-estreito' : 'so-largo'} viewBox={`0 0 ${largura} ${altura}`} role="img" aria-labelledby={`${id}-desc`} style={{ maxWidth: vertical ? largura : undefined }}>
      <desc id={`${id}-desc`}>{descricao}</desc>
      <defs>
        <marker id={`${id}-seta`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1,1 L9,5 L1,9" fill="none" stroke="context-stroke" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>
      {faixas.map(f => {
        const c = caixaDe({ col: 0, lin: f.lin }, vertical);
        return vertical
          ? <text key={f.rotulo} className="fluxo-faixa" x={c.cx} y={MARGEM.topo - 14} textAnchor="middle">{f.rotulo}</text>
          : <text key={f.rotulo} className="fluxo-faixa" x={largura - MARGEM.x} y={c.y - 12} textAnchor="end">{f.rotulo}</text>;
      })}
      {caminhos.map((a, i) => {
        const [mx, my] = meioDe(a.d);
        return (
          <g key={`${a.de}-${a.para}`} className="fluxo-aresta" data-tracejada={a.tracejada} style={{ ['--ordem' as string]: i }}>
            <path id={`${id}-c${i}`} d={a.d} pathLength={1} markerEnd={`url(#${id}-seta)`} />
            {comPontos && (
              <circle r="3.4" className="fluxo-ponto">
                <animateMotion dur={`${2.6 + (i % 3) * 0.5}s`} begin={`${0.9 + i * 0.35}s`} repeatCount="indefinite"><mpath href={`#${id}-c${i}`} /></animateMotion>
              </circle>
            )}
            {a.rotulo && (
              <g className="fluxo-rotulo" transform={`translate(${mx}, ${my})`}>
                <rect x={-a.rotulo.length * 3.6 - 9} y={-10} width={a.rotulo.length * 7.2 + 18} height={20} rx={10} />
                <text textAnchor="middle" dy="3.6">{a.rotulo}</text>
              </g>
            )}
          </g>
        );
      })}
      {nos.map((n, i) => {
        const c = caixas.get(n.id)!;
        return (
          <g key={n.id} className="fluxo-no" data-tom={n.tom} style={{ ['--ordem' as string]: i }} transform={`translate(${c.x}, ${c.y})`}>
            <rect width={CARTAO.largura} height={CARTAO.altura} rx={12} />
            <circle className="fluxo-marca" cx={16} cy={16} r={3.5} />
            <text className="fluxo-titulo" x={CARTAO.largura / 2} y={n.sub ? 29 : 37} textAnchor="middle">{n.titulo}</text>
            {n.sub && <text className="fluxo-sub" x={CARTAO.largura / 2} y={47} textAnchor="middle">{n.sub}</text>}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Diagrama de fluxo desenhado: cartões, ligações em ângulo reto com seta e um ponto que percorre cada caminho.
 * Os dois desenhos (largo e estreito) vão no HTML e o CSS mostra um deles: funciona sem JavaScript e não salta ao carregar.
 * A lista escondida descreve o mesmo fluxo para leitores de tela.
 */
export function Fluxo({ nos, arestas, faixas = [], descricao, id }: Props) {
  const raiz = useRef<HTMLDivElement>(null);
  const { fase, emMovimento } = usarEntrada(raiz);
  const comPontos = emMovimento && fase !== 'esperando';
  return (
    <div className="fluxo" ref={raiz} data-fase={fase}>
      <Desenho nos={nos} arestas={arestas} faixas={faixas} descricao={descricao} id={`${id}-l`} vertical={false} comPontos={comPontos} />
      <Desenho nos={nos} arestas={arestas} faixas={faixas} descricao={descricao} id={`${id}-e`} vertical comPontos={comPontos} />
      <ol className="so-leitor">
        {nos.map(n => <li key={n.id}>{n.titulo}{n.sub ? `: ${n.sub}` : ''}</li>)}
      </ol>
    </div>
  );
}
