import { useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { LINK_AGENDA, LINK_WHATSAPP } from '../lib/conteudo/contato';
import { PRODUTOS, type IdProduto, type Produto } from '../lib/conteudo/produtos';
import { Fio } from '../lib/fio/Fio';
import type { Marco } from '../lib/fio/trilha';
import { usarProgressoDe } from '../lib/fio/usarProgressoDe';
import { FIO_COLAGEM } from '../site/fio-colagem';
import { FioEscalado } from '../site/FioEscalado';
import { Pagina } from '../site/Pagina';
import { Print } from '../site/Print';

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
  { titulo: 'Entram por onde o trabalho já acontece.', exemplos: ['O AgroFlow lê os pedidos que chegam pelo WhatsApp.', 'O CRM OS parte do contato e da próxima ação de cada cliente.', 'O Church Manager vai da inscrição do evento até a entrada.'] },
  { titulo: 'O sistema faz o repetitivo. A pessoa confere e decide.', exemplos: ['O AgroFlow monta o pedido e a pessoa confere ao lado da conversa.', 'O CRM OS cria a próxima tarefa a cada contato registrado.', 'O Church Manager gera os slides da pregação a partir do texto.'] },
  { titulo: 'Tudo em um lugar só.', exemplos: ['Pedidos, compra e carga.', 'Pessoas, funil, pós-venda e metas.', 'Eventos, cultos, músicas e finanças.'] },
];

const DECISOES = [
  { etapa: 'Entender', decide: 'Uma pessoa conversa com quem vive a operação.', executa: 'o motor organiza o que foi ouvido' },
  { etapa: 'Definir', decide: 'Uma pessoa escolhe o que o produto faz e o que não faz.', executa: 'o motor detalha telas e regras' },
  { etapa: 'Construir', decide: 'Uma pessoa aprova cada entrega.', executa: 'o motor escreve, testa e revisa' },
  { etapa: 'Validar', decide: 'Uma pessoa confere com você, na operação real.', executa: 'o motor repete os testes a cada mudança' },
  { etapa: 'Evoluir', decide: 'Uma pessoa decide a próxima melhoria.', executa: 'o motor prepara as melhorias, e o suporte passa por ele' },
];

const RESPOSTAS = [
  { pergunta: 'Quem me atende depois?', resposta: 'O suporte responde pelo mesmo motor que constrói o produto. Toda decisão tem uma pessoa responsável.' },
  { pergunta: 'O produto para no tempo?', resposta: 'Não. O que a sua operação pedir entra na fila de melhorias do produto.' },
  { pergunta: 'Como é começar?', resposta: 'Com implantação acompanhada: entramos na sua operação com você, um passo por vez.' },
];

const TRILHA_PONTA: Marco[] = [{ em: 0, forma: 'emaranhado' }, { em: 1, forma: 'linha' }];
const cores = (p: Produto) => ({ '--cor': p.corClara, '--cor-texto': p.corTexto } as CSSProperties);

function ProdutoNaHome({ p }: { p: Produto }) {
  return (
    <article className="dir-prova" style={cores(p)}>
      <div className="prova-texto">
        <p className="prova-nome" data-reveal>{p.nome}</p>
        <h3 className="prova-promessa" data-palavras>{p.promessa}</h3>
        <p className="prova-para" data-reveal>{p.paraQuem}</p>
        <p className="prova-apoio" data-reveal>{p.descricao}</p>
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
          <div className="bloco-cabeca">
            <p className="sis" data-reveal>em comum</p>
            <h2 data-palavras>O que os três têm em comum.</h2>
          </div>
          <ol className="em-comum">
            {EM_COMUM.map(c => (
              <li key={c.titulo} data-reveal>
                <h3>{c.titulo}</h3>
                <ul>{c.exemplos.map(e => <li key={e}>{e}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>

        <section className="dir-bloco" id="como-nasce">
          <div className="bloco-cabeca">
            <p className="sis" data-reveal>método</p>
            <h2 data-palavras>Uma pessoa decide. Um motor executa e confere.</h2>
            <Link to="/p/metodo" className="dir-linha" data-reveal><span>Ver o método completo</span><span aria-hidden="true">→</span></Link>
          </div>
          <ol className="decisoes">
            {DECISOES.map((d, i) => (
              <li key={d.etapa} data-reveal>
                <span className="sis">0{i + 1}</span>
                <h3>{d.etapa}</h3>
                <p className="gente">{d.decide}</p>
                <p className="sis">{d.executa}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="dir-bloco papel" id="depois-da-entrega">
          <div className="bloco-cabeca">
            <p className="sis" data-reveal>depois da entrega</p>
            <h2 data-palavras>O fio continua.</h2>
          </div>
          <dl className="perguntas">
            {RESPOSTAS.map(r => (<div key={r.pergunta} data-reveal><dt>{r.pergunta}</dt><dd>{r.resposta}</dd></div>))}
          </dl>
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
