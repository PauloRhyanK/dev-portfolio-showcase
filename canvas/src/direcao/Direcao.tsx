import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Demo } from '../demos/agroflow/Demo';
import { PRODUTOS } from '../lib/conteudo/produtos';
import { FIO_COLAGEM } from './fio-colagem';
import { ligarMovimento } from './movimento';
import { Conversa, FolhaDePapel, TelaPedido } from './Objetos';
import { Sinal, type IdSinal } from './Sinal';
import './direcao.css';

const NOS = [
  { fala: 'O pedido chegou por áudio e ninguém anotou.', origem: 'WhatsApp', hora: '05:12' },
  { fala: 'A planilha tem três versões, e cada pessoa usa uma.', origem: 'planilha', hora: '08:40' },
  { fala: 'O sistema novo não conversa com o antigo.', origem: 'dois sistemas', hora: '11:05' },
  { fala: 'Só uma pessoa sabe como tudo funciona.', origem: 'memória', hora: '17:30' },
];

const DURACAO_ABERTURA = 1.5;

function deveAbrir(): boolean {
  if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (new URLSearchParams(location.search).has('sem-abertura')) return false;
  try { return sessionStorage.getItem('kt.abertura') !== '1'; } catch { return true; }
}

export function Direcao() {
  const raiz = useRef<HTMLDivElement>(null);
  const [abrindo, definirAbrindo] = useState(deveAbrir);
  const atraso = useRef(abrindo ? DURACAO_ABERTURA - 0.35 : 0);

  useEffect(() => {
    if (!abrindo) return;
    try { sessionStorage.setItem('kt.abertura', '1'); } catch { /* sem armazenamento: a abertura só repete */ }
    const t = setTimeout(() => definirAbrindo(false), DURACAO_ABERTURA * 1000 + 700);
    return () => clearTimeout(t);
  }, [abrindo]);

  useEffect(() => (raiz.current ? ligarMovimento(raiz.current, atraso.current) : undefined), []);

  const agro = PRODUTOS.agroflow;
  return (
    <div className="dir" ref={raiz}>
      {abrindo && (
        <div className="abertura-cortina" aria-hidden="true">
          <Sinal tamanho={120} />
        </div>
      )}

      <header className="dir-topo">
        <Link to="/p/direcao" className="dir-marca"><Sinal tamanho={30} /><span>KusterTech</span></Link>
        <nav aria-label="Principal">
          {Object.values(PRODUTOS).map(p => <Link key={p.id} to={`/p/${p.id}`}>{p.nome}</Link>)}
          <Link to="/p/metodo">Método</Link>
        </nav>
        <Link to="/p/mapa" className="dir-botao">Mapa da operação <span aria-hidden="true">→</span></Link>
      </header>

      <main>
        <section className="dir-hero" id="topo">
          <div className="dir-hero-texto">
            <p className="sis" data-reveal>nó 00 <i /> casa de produtos digitais</p>
            <h1 data-palavras data-primeiro>O complexo, naturalmente simples.</h1>
            <p className="dir-apoio" data-reveal>Construímos produtos que organizam operações inteiras. Três deles já rodam empresas reais, todos os dias.</p>
            <p className="gente" data-reveal>“O pedido chegou por áudio e ninguém anotou.”</p>
          </div>

          <div className="colagem">
            <svg className="colagem-fio" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d={FIO_COLAGEM} pathLength={1} data-fio="0.72" />
            </svg>
            <FolhaDePapel />
            <Conversa />
            <TelaPedido />
          </div>

          <ul className="em-operacao" aria-label="Produtos em operação">
            {Object.values(PRODUTOS).map((p, i) => (
              <li key={p.id} data-reveal style={{ ['--cor' as string]: p.corTexto }}>
                <Link to={`/p/${p.id}`}>
                  <span className="sis">0{i + 1}</span>
                  <Sinal de={p.id as IdSinal} tamanho={34} />
                  <strong>{p.nome}</strong>
                  <em>{p.promessa}</em>
                  <span className="sis estado"><b />em operação</span>
                  <span className="seta" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="dir-nos" id="nos">
          <div className="dir-nos-cabeca">
            <p className="sis" data-reveal>nós 01 a 04 <i /> o que ouvimos de quem cuida da operação</p>
            <h2 data-palavras>Toda operação começa com um nó.</h2>
          </div>
          <ol>
            {NOS.map((n, i) => (
              <li key={n.fala} data-reveal>
                <span className="sis">nó 0{i + 1}</span>
                <p className="gente">“{n.fala}”</p>
                <span className="sis meta">{n.hora} · {n.origem}</span>
                <Sinal tamanho={40} />
              </li>
            ))}
          </ol>
        </section>

        <section className="dir-prova" id="prova-agroflow" style={{ ['--cor' as string]: '#6FD3A4' }}>
          <svg className="prova-fio" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,74 L20,34 L39,60 L61,26 L80,52 L100,36" pathLength={1} data-fio-rolagem />
          </svg>
          <div className="prova-texto">
            <p className="sis" data-reveal>prova 01 / 03 <i /> {agro.cliente}</p>
            <p className="prova-nome" data-reveal><Sinal de="agroflow" tamanho={44} />{agro.nome}</p>
            <h2 data-palavras>{agro.promessa}</h2>
            <p className="gente" data-reveal>“Às cinco da manhã o pedido chega por áudio. Alguém ouve, anota, digita e torce para não ter errado.”</p>
            <p className="prova-apoio" data-reveal>{agro.apoio}</p>
            <Link to="/p/agroflow" className="dir-linha" data-reveal><span>Conhecer o AgroFlow</span><span aria-hidden="true">→</span></Link>
          </div>
          <div className="prova-palco" data-reveal>
            <p className="sis">experimente <i /> responda a dúvida do pedido</p>
            <Demo compacta />
          </div>
          <dl className="prova-fatos">
            <div data-reveal><dt className="sis">pedidos</dt><dd data-contar="680">680</dd></div>
            <div data-reveal><dt className="sis">mensagens lidas</dt><dd data-contar="9287">9.287</dd></div>
            <div data-reveal><dt className="sis">acerto em PDF</dt><dd data-contar="100" data-sufixo="%">100%</dd></div>
            <div data-reveal><dt className="sis">acerto em conversa</dt><dd data-contar="70" data-sufixo="%">70%</dd></div>
          </dl>
          <p className="sis prova-nota">carga medida em novembro de 2026 · por isso a pessoa sempre confere</p>
        </section>

        <footer className="dir-rodape">
          <p className="sis">estudo de direção de arte <i /> topo da home e uma prova</p>
          <p className="rodape-nome" aria-label="KusterTech">Kuster<span>Tech</span></p>
          <svg className="rodape-fio" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0,10 C20,10 22,2 34,4 S44,18 56,14 70,2 82,8 92,12 100,10" pathLength={1} data-fio-rolagem /></svg>
        </footer>
      </main>
    </div>
  );
}
