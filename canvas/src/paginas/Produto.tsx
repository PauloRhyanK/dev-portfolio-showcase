import { LINK_AGENDA, LINK_WHATSAPP } from '../lib/conteudo/contato';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Cabecalho } from '../componentes/Cabecalho';
import { PRODUTOS, type IdProduto } from '../lib/conteudo/produtos';
import { Fio } from '../lib/fio/Fio';
import type { Marco } from '../lib/fio/trilha';
import { usarProgresso, usarVertical } from '../lib/fio/usarProgresso';
import './home.css';
import './produto.css';

const TIPO_DO_MAPA: Record<IdProduto, string> = { agroflow: 'agro', 'crm-os': 'crm', 'church-manager': 'church' };

const IMPLANTACAO = [
  { titulo: 'Entramos com você', texto: 'A implantação é acompanhada: começamos por uma parte da operação e ampliamos quando ela estiver rodando bem.' },
  { titulo: 'Tem quem atenda', texto: 'O suporte responde pelo mesmo motor que constrói o produto, e toda decisão tem uma pessoa responsável.' },
  { titulo: 'O produto continua', texto: 'O que a sua operação pedir entra na fila de melhorias do produto.' },
];

export function Produto({ id, demo }: { id: IdProduto; demo: ReactNode }) {
  const p = PRODUTOS[id];
  const progresso = usarProgresso();
  const vertical = usarVertical();
  const trilha: Marco[] = [{ em: 0, forma: 'emaranhado' }, { em: 0.5, forma: p.forma }, { em: 1, forma: 'linha' }];
  return (
    <div className="produto" style={{ ['--cor' as string]: p.cor, ['--cor-texto' as string]: p.corTexto }}>
      <Fio trilha={trilha} progresso={progresso} cor={p.cor} vertical={vertical} />
      <Cabecalho />
      <main>
        <section id="promessa" className="trecho abertura">
          <div className="miolo">
            <span className="selo">Em operação, abrindo para novos clientes</span>
            <span className="rotulo">{p.nome}</span>
            <h1>{p.promessa}</h1>
            <p className="apoio">{p.apoio}</p>
            <a className="botao" href="#demonstracao">Experimentar</a>
          </div>
        </section>

        <section id="no" className="trecho">
          <div className="miolo">
            <span className="rotulo">O nó</span>
            <h2 className="no-texto">{p.no}</h2>
          </div>
        </section>

        <section id="demonstracao" className="trecho">
          <div className="miolo">
            <span className="rotulo">A demonstração</span>
            <h2>Faça você.</h2>
            {demo}
          </div>
        </section>

        <section id="hoje-e-a-caminho" className="trecho">
          <div className="miolo">
            <span className="rotulo">O que existe</span>
            <div className="duas-listas">
              <div>
                <h3>Hoje</h3>
                <ul>{p.hoje.map(h => <li key={h}>{h}</li>)}</ul>
              </div>
              <div>
                <h3>A caminho</h3>
                {p.aCaminho.length > 0 ? <ul>{p.aCaminho.map(h => <li key={h}>{h}</li>)}</ul> : <p>Nada anunciado por enquanto.</p>}
              </div>
            </div>
          </div>
        </section>

        <section id="implantacao" className="trecho">
          <div className="miolo">
            <span className="rotulo">Implantação acompanhada</span>
            <h2>Como é começar.</h2>
            <dl className="respostas">
              {IMPLANTACAO.map(i => (<div key={i.titulo}><dt>{i.titulo}</dt><dd>{i.texto}</dd></div>))}
            </dl>
          </div>
        </section>

        <section id="fatos" className="trecho">
          <div className="miolo">
            <span className="rotulo">Fatos</span>
            <ul className="fatos-produto">{p.fatos.map(f => <li key={f}>{f}</li>)}</ul>
          </div>
        </section>

        <section id="conversa" className="trecho fecho">
          <div className="miolo">
            <span className="rotulo">Próximo passo</span>
            <h2>Veja se o {p.nome} serve para a sua operação.</h2>
            <div className="acoes">
              <Link className="botao" to={`/p/mapa?tipo=${TIPO_DO_MAPA[id]}`}>Montar o mapa da minha operação</Link>
              <a href={LINK_WHATSAPP} target="_blank" rel="noreferrer" className="botao vazado">Falar pelo WhatsApp</a>
              <a href={LINK_AGENDA} target="_blank" rel="noreferrer" className="botao vazado">Marcar uma conversa</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
