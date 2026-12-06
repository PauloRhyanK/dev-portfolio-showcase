import { Link } from 'react-router-dom';
import { LINK_AGENDA, LINK_WHATSAPP } from '../lib/conteudo/contato';
import { PRODUTOS, type IdProduto } from '../lib/conteudo/produtos';
import { caminhoSvg, forma } from '../lib/fio/formas';
import { FioEscalado } from '../site/FioEscalado';
import { ModoDemo } from '../site/ModoDemo';
import { Pagina } from '../site/Pagina';
import { Print } from '../site/Print';

const TIPO_DO_MAPA: Record<IdProduto, string> = { agroflow: 'agro', 'crm-os': 'crm', 'church-manager': 'church' };
const TELA_DE_CAPA: Record<IdProduto, string> = { agroflow: 'pedidos', 'crm-os': 'hoje', 'church-manager': 'ponte-ao-vivo' };

const IMPLANTACAO = [
  { titulo: 'Entramos com você', texto: 'A implantação é acompanhada: começamos por uma parte da operação e ampliamos quando ela estiver rodando bem.' },
  { titulo: 'Tem quem atenda', texto: 'O suporte responde pelo mesmo motor que constrói o produto, e toda decisão tem uma pessoa responsável.' },
  { titulo: 'O produto continua', texto: 'O que a sua operação pedir entra na fila de melhorias do produto.' },
];

export function Produto({ id }: { id: IdProduto }) {
  const p = PRODUTOS[id];
  const capa = p.telas.find(t => t.id === TELA_DE_CAPA[id])!;
  return (
    <Pagina produto={p}>
      <main className="produto">
        <section id="promessa" className="prod-hero">
          <FioEscalado className="prod-forma" d={caminhoSvg(forma(p.forma)).replace(/([ML])/g, ' $1').trim()} base={[600, 330]} fio={1} />
          <div className="prod-hero-texto">
            <p className="prova-nome" data-reveal>{p.nome}</p>
            <h1 data-palavras data-primeiro>{p.promessa}</h1>
            <p className="prova-para" data-reveal>{p.paraQuem}</p>
            <p className="prova-apoio" data-reveal>{p.descricao}</p>
            <a className="botao claro" href="#demonstracao" data-reveal>Abrir o modo demonstração</a>
          </div>
          <div className="prod-capa"><Print tela={capa} produto={p.nome} paralaxe={6} prioridade /></div>
        </section>

        <section id="no" className="dir-bloco prod-no">
          <p className="sis" data-reveal>o problema</p>
          <p className="no-fala" data-reveal>{p.problema}</p>
        </section>

        <section id="demonstracao" className="dir-bloco papel">
          <div className="bloco-largo">
            <p className="sis" data-reveal>modo demonstração</p>
            <h2 data-palavras>Veja o {p.nome} por dentro.</h2>
            <p className="dir-apoio" data-reveal>São as telas do produto, com dados de exemplo. Escolha uma na lista ou avance uma a uma.</p>
          </div>
          <div className="prod-demo" data-reveal><ModoDemo produto={p} /></div>
        </section>

        <section id="hoje-e-a-caminho" className="dir-bloco">
          <div className="bloco-cabeca">
            <p className="sis" data-reveal>funções</p>
            <h2 data-palavras>Pronto e por vir.</h2>
          </div>
          <div className="duas-listas">
            <div data-reveal>
              <h3>Hoje</h3>
              <ol>{p.hoje.map((h, i) => <li key={h}><span className="sis">{String(i + 1).padStart(2, '0')}</span>{h}</li>)}</ol>
            </div>
            <div data-reveal className="a-caminho">
              <h3>A caminho</h3>
              {p.aCaminho.length > 0 ? <ol>{p.aCaminho.map(h => <li key={h}><span className="sis">em breve</span>{h}</li>)}</ol> : <p>Nada anunciado por enquanto.</p>}
            </div>
          </div>
        </section>

        <section id="para-quem" className="prod-fatos">
          <p className="sis" data-reveal>para quem é</p>
          <ul>{p.perfis.map(f => <li key={f} data-reveal>{f}</li>)}</ul>
        </section>

        <section id="implantacao" className="dir-bloco papel">
          <div className="bloco-cabeca">
            <p className="sis" data-reveal>implantação acompanhada</p>
            <h2 data-palavras>Como é começar.</h2>
          </div>
          <dl className="perguntas">
            {IMPLANTACAO.map(i => (<div key={i.titulo} data-reveal><dt>{i.titulo}</dt><dd>{i.texto}</dd></div>))}
          </dl>
        </section>

        <section id="conversa" className="dir-bloco prod-conversa">
          <h2 data-palavras>Veja se o {p.nome} serve para a sua operação.</h2>
          <div className="acoes" data-reveal>
            <Link className="botao" to={`/p/mapa?tipo=${TIPO_DO_MAPA[id]}`}>Montar o mapa da minha operação</Link>
            <a href={LINK_WHATSAPP} target="_blank" rel="noreferrer" className="botao vazado">Falar pelo WhatsApp</a>
            <a href={LINK_AGENDA} target="_blank" rel="noreferrer" className="botao vazado">Marcar uma conversa</a>
          </div>
        </section>
      </main>
    </Pagina>
  );
}
