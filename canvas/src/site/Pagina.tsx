import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LINK_AGENDA, LINK_WHATSAPP } from '../lib/conteudo/contato';
import { PRODUTOS, type Produto } from '../lib/conteudo/produtos';
import { ligarMovimento } from './movimento';
import { Sinal } from './Sinal';
import './site.css';

const DURACAO_ABERTURA = 1.5;

function deveAbrir(): boolean {
  if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (new URLSearchParams(location.search).has('sem-abertura') || new URLSearchParams(location.search).has('progresso')) return false;
  try { return sessionStorage.getItem('kt.abertura') !== '1'; } catch { return true; }
}

export function Topo() {
  return (
    <header className="dir-topo">
      <Link to="/p/home" className="dir-marca" aria-label="KusterTech"><Sinal tamanho={30} /><span>KusterTech</span></Link>
      <nav aria-label="Principal">
        {Object.values(PRODUTOS).map(p => <Link key={p.id} to={`/p/${p.id}`}>{p.nome}</Link>)}
        <Link to="/p/metodo">Método</Link>
      </nav>
      <Link to="/p/mapa" className="dir-botao">Mapa da operação <span aria-hidden="true">→</span></Link>
    </header>
  );
}

export function Rodape() {
  return (
    <footer className="dir-rodape">
      <div className="rodape-linhas">
        <ul aria-label="Produtos">
          {Object.values(PRODUTOS).map(p => <li key={p.id}><Link to={`/p/${p.id}`}>{p.nome}</Link></li>)}
        </ul>
        <ul aria-label="Empresa">
          <li><Link to="/p/metodo">Método</Link></li>
          <li><Link to="/p/mapa">Mapa da operação</Link></li>
          <li><Link to="/p/privacidade">Privacidade</Link></li>
        </ul>
        <ul aria-label="Contato">
          <li><a href={LINK_WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a></li>
          <li><a href={LINK_AGENDA} target="_blank" rel="noreferrer">Pedir uma conversa</a></li>
        </ul>
      </div>
      <p className="rodape-nome" aria-hidden="true">Kuster<span>Tech</span></p>
      <svg className="rodape-fio" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0,10 C20,10 22,2 34,4 S44,18 56,14 70,2 82,8 92,12 100,10" pathLength={1} data-fio-rolagem /></svg>
      <p className="sis">protótipo do novo site <i /> dezembro de 2026</p>
    </footer>
  );
}

/** Casca de todas as páginas: três vozes, topo, rodapé e o vocabulário de movimento. */
export function Pagina({ children, produto, abertura = false, rodape = true }: { children: ReactNode; produto?: Produto; abertura?: boolean; rodape?: boolean }) {
  const raiz = useRef<HTMLDivElement>(null);
  const [abrindo, definirAbrindo] = useState(() => abertura && deveAbrir());
  const atraso = useRef(abrindo ? DURACAO_ABERTURA - 0.35 : 0);

  useEffect(() => {
    if (!abrindo) return;
    try { sessionStorage.setItem('kt.abertura', '1'); } catch { /* sem armazenamento: a abertura só repete */ }
    const t = setTimeout(() => definirAbrindo(false), DURACAO_ABERTURA * 1000 + 700);
    return () => clearTimeout(t);
  }, [abrindo]);

  useEffect(() => (raiz.current ? ligarMovimento(raiz.current, atraso.current) : undefined), []);

  const cores = produto ? ({ '--cor': produto.corClara, '--cor-texto': produto.corTexto, '--cor-fio': produto.cor } as CSSProperties) : undefined;
  return (
    <div className="dir" ref={raiz} style={cores}>
      {abrindo && <div className="abertura-cortina" aria-hidden="true"><Sinal tamanho={120} /></div>}
      <Topo />
      {children}
      {rodape && <Rodape />}
    </div>
  );
}
