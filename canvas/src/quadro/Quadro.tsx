import { useRef } from 'react';
import { TransformComponent, TransformWrapper, type ReactZoomPanPinchRef } from 'react-zoom-pan-pinch';
import { PAGINAS } from '@site/lib/conteudo/site';
import { Prancha } from './Prancha';
import { LINHAS, PRANCHAS, type Grupo } from './pranchas';
import './quadro.css';

const GRUPOS = Object.keys(LINHAS) as Grupo[];
const TOPO = 150; // altura reservada ao índice
const ROTULO = 70; // distância do título do grupo até as pranchas

const FLUXOS: { titulo: string; passos: string[] }[] = [
  { titulo: 'Pela história', passos: ['Home', 'Três provas', 'Página do produto', 'Mapa já no segmento', 'WhatsApp com o retrato'] },
  { titulo: 'Direto ao produto', passos: ['Anúncio ou indicação', 'Página do produto', 'Demonstração', 'Mapa já no segmento', 'WhatsApp com o retrato'] },
  { titulo: 'Sem passar pelo mapa', passos: ['Qualquer página', 'WhatsApp ou agenda'] },
];

function MapaDoSite() {
  const [home, ...outras] = PAGINAS;
  return (
    <div className="desenho-mapa">
      <div className="caixa raiz"><strong>{home.titulo}</strong><span>{home.funcao}</span></div>
      <div className="ramos">
        {outras.map(p => (<div key={p.id} className="caixa"><strong>{p.titulo}</strong><span>{p.funcao}</span><small>{p.rota}</small></div>))}
      </div>
    </div>
  );
}

function FluxoDeConversao() {
  return (
    <div className="desenho-fluxo">
      {FLUXOS.map(f => (
        <div key={f.titulo}>
          <strong>{f.titulo}</strong>
          <ol>{f.passos.map(p => <li key={p}>{p}</li>)}</ol>
        </div>
      ))}
    </div>
  );
}

const DESENHOS: Record<string, JSX.Element> = { 'mapa-do-site': <MapaDoSite />, 'fluxo-de-conversao': <FluxoDeConversao /> };

export function Quadro() {
  const controle = useRef<ReactZoomPanPinchRef>(null);
  const escalaInicial = typeof innerWidth === 'number' && innerWidth < 768 ? 0.5 : 0.6;
  const semMovimento = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const irPara = (g: Grupo) => controle.current?.setTransform(24 - LINHAS[g].x * escalaInicial, TOPO - (LINHAS[g].y - ROTULO) * escalaInicial, escalaInicial, semMovimento ? 0 : 300);

  return (
    <div className="quadro">
      <header className="quadro-indice">
        <h1>Canvas do novo site</h1>
        <p>Arraste para mover, use a roda ou a pinça para aproximar. Cada prancha é o protótipo real.</p>
        <nav aria-label="Grupos">{GRUPOS.map(g => <button key={g} type="button" onClick={() => irPara(g)}>{g}</button>)}</nav>
      </header>
      <TransformWrapper ref={controle} minScale={0.05} maxScale={1.5} initialScale={0.22} initialPositionX={24} initialPositionY={TOPO + 20} limitToBounds={false} wheel={{ step: 0.08 }} doubleClick={{ disabled: true }} panning={{ excluded: ['a', 'button'] }} pinch={{ excluded: ['a', 'button'] }}>
        <TransformComponent wrapperClass="quadro-area" contentClass="quadro-conteudo">
          {GRUPOS.map(g => <h2 key={g} className="quadro-grupo" style={{ left: LINHAS[g].x, top: LINHAS[g].y - ROTULO }}>{g}</h2>)}
          {PRANCHAS.map(p => <Prancha key={p.id} def={p}>{DESENHOS[p.id]}</Prancha>)}
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
}
