import { useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { LINK_AGENDA, LINK_WHATSAPP } from '@site/lib/conteudo/contato';
import { PRODUTOS, type IdProduto, type Produto } from '@site/lib/conteudo/produtos';
import { Fio } from '@site/lib/fio/Fio';
import type { Marco } from '@site/lib/fio/trilha';
import { usarProgressoDe } from '@site/lib/fio/usarProgressoDe';
import { Acompanhamento } from '@site/componentes/Acompanhamento';
import { FIO_COLAGEM } from '@site/componentes/fio-colagem';
import { Ciclo } from '@site/componentes/fluxo/Ciclo';
import { FioEscalado } from '@site/componentes/FioEscalado';
import { Pagina } from '@site/componentes/Pagina';
import { Print } from '@site/componentes/Print';

const NOS = [
  'O pedido chega por áudio e alguém precisa ouvir, anotar e digitar.',
  'A planilha tem três versões, e cada pessoa usa uma.',
  'O sistema novo não conversa com o antigo.',
  'Só uma pessoa sabe como tudo funciona.',
];

/** A tela que representa cada produto na home. */
const TELA_DA_HOME: Record<IdProduto, string> = { agroflow: 'pedidos', 'crm-os': 'funil', 'church-manager': 'roteiro' };
const telaDe = (p: Produto) => p.telas.find(t => t.id === TELA_DA_HOME[p.id])!;

const EM_COMUM = [
  { titulo: 'Entram por onde o trabalho já acontece.', marca: 'entrada' },
  { titulo: 'O sistema faz o repetitivo. Você confere e decide.', marca: 'conferencia' },
  { titulo: 'Tudo em um lugar só.', marca: 'lugar' },
] as const;

/** Um desenho pequeno para cada ideia em comum: várias entradas num ponto, um visto, várias peças numa caixa. */
const MARCAS: Record<(typeof EM_COMUM)[number]['marca'], string> = {
  entrada: 'M4 8h14M4 20h14M4 32h14M18 8c8 0 8 12 16 12M18 32c8 0 8-12 16-12M18 20h16',
  conferencia: 'M6 22l9 9 19-22',
  lugar: 'M6 6h28v28H6zM6 18h28M18 18v16',
};

const TRILHA_PONTA: Marco[] = [{ em: 0, forma: 'emaranhado' }, { em: 1, forma: 'linha' }];
const cores = (p: Produto) => ({ '--cor': p.corClara, '--cor-texto': p.corTexto } as CSSProperties);

function ProdutoNaHome({ p }: { p: Produto }) {
  return (
    <article className="dir-prova" style={cores(p)}>
      <div className="prova-texto">
        <p className="prova-nome" data-reveal>{p.nome}</p>
        <h3 className="prova-promessa" data-palavras>{p.promessa}</h3>
        <p className="prova-para" data-reveal>{p.paraQuem}</p>
        <ul className="prova-destaques" data-reveal>{p.destaques.map(d => <li key={d}>{d}</li>)}</ul>
        <Link to={`/p/${p.id}#demonstracao`} className="dir-linha" data-reveal><span>Ver o {p.nome} em modo demonstração</span><span aria-hidden="true">→</span></Link>
      </div>
      <Link to={`/p/${p.id}#demonstracao`} className="prova-palco" aria-label={`Abrir o modo demonstração do ${p.nome}`}>
        <Print tela={telaDe(p)} produto={p.nome} paralaxe={5} />
      </Link>
    </article>
  );
}

export function Home() {
  const trechoPonta = useRef<HTMLElement>(null);
  const progresso = usarProgressoDe(trechoPonta);
  const produtos = Object.values(PRODUTOS);
  return (
    <Pagina abertura>
      <main>
        <section className="dir-hero" id="emaranhado">
          <div className="dir-hero-texto">
            <h1 data-palavras data-primeiro>O complexo, naturalmente simples.</h1>
            <p className="dir-apoio" data-reveal>Construímos produtos que organizam operações inteiras. Conheça três deles.</p>
            <div className="acoes" data-reveal>
              <a href="#tres-provas" className="botao">Ver os produtos</a>
              <Link to="/p/mapa" className="botao vazado">Montar o mapa da minha operação</Link>
            </div>
          </div>
          <div className="colagem telas">
            <FioEscalado className="colagem-fio" d={FIO_COLAGEM} fio={0.75} />
            <Print tela={telaDe(PRODUTOS.agroflow)} produto="AgroFlow" className="tela-a" paralaxe={12} prioridade />
            <Print tela={telaDe(PRODUTOS['crm-os'])} produto="CRM OS" className="tela-b" paralaxe={-6} prioridade />
            <Print tela={telaDe(PRODUTOS['church-manager'])} produto="Church Manager" className="tela-c" paralaxe={8} prioridade />
          </div>
          <ul className="lista-produtos" aria-label="Produtos">
            {produtos.map(p => (
              <li key={p.id} data-reveal style={cores(p)}>
                <Link to={`/p/${p.id}`} aria-label={`${p.nome}. ${p.paraQuem}`}>
                  <strong>{p.nome}</strong>
                  <span className="para-quem">{p.paraQuem}</span>
                  <span className="descricao">{p.descricao}</span>
                  <span className="destaques">{p.destaques.join(' · ')}</span>
                  <span className="seta" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="dir-nos" id="nos">
          <div className="dir-nos-cabeca">
            <h2 data-palavras>Toda operação começa com um nó.</h2>
            <p className="dir-apoio" data-reveal>Antes de qualquer sistema, existe um trabalho que trava sempre no mesmo ponto.</p>
          </div>
          <ol>{NOS.map(n => <li key={n} data-reveal><p>{n}</p></li>)}</ol>
        </section>

        <section className="dir-ponta" id="primeiro-fio" ref={trechoPonta}>
          <Fio className="ponta-fio" trilha={TRILHA_PONTA} progresso={progresso} cor="currentColor" vertical={false} />
          <h2 data-palavras>Em todo emaranhado existe uma ponta. Nosso trabalho é encontrar essa ponta e puxar.</h2>
        </section>

        <section className="dir-provas" id="tres-provas">
          <header className="provas-cabeca">
            <p className="sis" data-reveal>três produtos</p>
            <h2 data-palavras>O mesmo fio, em três produtos.</h2>
          </header>
          {produtos.map(p => <ProdutoNaHome key={p.id} p={p} />)}
        </section>

        <section className="dir-bloco papel" id="em-comum">
          <h2 data-palavras>O que os três têm em comum.</h2>
          <ol className="em-comum bloco-inteiro">
            {EM_COMUM.map(c => (
              <li key={c.titulo} data-reveal>
                <svg viewBox="0 0 40 40" width="56" height="56" aria-hidden="true"><path d={MARCAS[c.marca]} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <h3>{c.titulo}</h3>
              </li>
            ))}
          </ol>
        </section>

        <section className="dir-bloco" id="como-nasce">
          <h2 data-palavras>Você decide. Nossa IA faz o trabalho pesado.</h2>
          <div className="bloco-inteiro" data-reveal><Ciclo id="metodo-home" /></div>
          <Link to="/p/metodo" className="dir-linha" data-reveal><span>Ver o método</span><span aria-hidden="true">→</span></Link>
        </section>

        <section className="dir-bloco papel" id="depois-da-entrega">
          <h2 data-palavras>Como é começar.</h2>
          <div className="bloco-inteiro"><Acompanhamento /></div>
        </section>

        <section className="dir-fecho" id="seu-fio">
          <h2 data-palavras>Realize mais, naturalmente.</h2>
          <p className="dir-apoio" data-reveal>Em menos de um minuto, monte o retrato da sua operação e veja por onde começar.</p>
          <div className="acoes" data-reveal>
            <Link to="/p/mapa" className="botao claro">Montar o mapa da minha operação</Link>
            <a href={LINK_WHATSAPP} target="_blank" rel="noreferrer" className="botao vazado claro">Falar pelo WhatsApp</a>
            <a href={LINK_AGENDA} target="_blank" rel="noreferrer" className="botao vazado claro">Marcar uma conversa</a>
          </div>
          <p className="gente assinatura" data-reveal>Paulo Kuster, fundador</p>
        </section>
      </main>
    </Pagina>
  );
}
