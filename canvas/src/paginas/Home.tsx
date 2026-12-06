import { LINK_AGENDA, LINK_WHATSAPP } from '../lib/conteudo/contato';
import { Link } from 'react-router-dom';
import { Cabecalho } from '../componentes/Cabecalho';
import { Prova } from '../componentes/Prova';
import { PRODUTOS } from '../lib/conteudo/produtos';
import { Fio } from '../lib/fio/Fio';
import { TRILHA_HOME, corEm } from '../lib/fio/trilha';
import { usarProgresso, usarVertical } from '../lib/fio/usarProgresso';
import './home.css';

const NOS = [
  'O pedido chegou por áudio e ninguém anotou.',
  'A planilha tem três versões, e cada pessoa usa uma.',
  'O sistema novo não conversa com o antigo.',
  'Só uma pessoa sabe como tudo funciona.',
];

const DECISOES = [
  { etapa: 'Entender', decide: 'Uma pessoa conversa com quem vive a operação.', executa: 'O motor organiza o que foi ouvido.' },
  { etapa: 'Definir', decide: 'Uma pessoa escolhe o que o produto faz e o que não faz.', executa: 'O motor detalha telas e regras.' },
  { etapa: 'Construir', decide: 'Uma pessoa aprova cada entrega.', executa: 'O motor escreve, testa e revisa.' },
  { etapa: 'Validar', decide: 'Uma pessoa confere com você, na operação real.', executa: 'O motor repete os testes a cada mudança.' },
  { etapa: 'Evoluir', decide: 'Uma pessoa decide a próxima melhoria.', executa: 'O motor prepara as melhorias, e o suporte passa por ele.' },
];

const RESPOSTAS = [
  { pergunta: 'Quem me atende?', resposta: 'O suporte responde pelo mesmo motor que constrói o produto. Toda decisão tem uma pessoa responsável.' },
  { pergunta: 'O produto para no tempo?', resposta: 'Não. Cada produto roda uma operação real todos os dias, e o que ela pede vira melhoria.' },
  { pergunta: 'Como é começar?', resposta: 'Com implantação acompanhada: entramos na sua operação com você, um passo por vez.' },
];

export function Home() {
  const progresso = usarProgresso();
  const vertical = usarVertical();
  return (
    <>
      <Fio trilha={TRILHA_HOME} progresso={progresso} cor={corEm(progresso)} vertical={vertical} />
      <Cabecalho />
      <main className="home">
        <section id="emaranhado" className="trecho abertura">
          <div className="miolo">
            <span className="rotulo">KusterTech · casa de produtos digitais</span>
            <h1>O complexo, naturalmente simples.</h1>
            <p className="apoio">Construímos produtos que organizam operações inteiras. Três deles já rodam empresas reais todos os dias.</p>
            <ul className="atalhos" aria-label="Produtos">
              {Object.values(PRODUTOS).map(p => (
                <li key={p.id}><Link to={`/p/${p.id}`} style={{ ['--cor' as string]: p.cor }}>{p.nome}</Link></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="nos" className="trecho">
          <div className="miolo">
            <span className="rotulo">Os nós</span>
            <h2>Toda operação começa assim.</h2>
            <ul className="nos">{NOS.map(n => <li key={n}>{n}</li>)}</ul>
          </div>
        </section>

        <section id="primeiro-fio" className="trecho">
          <div className="miolo">
            <span className="rotulo">O primeiro fio</span>
            <h2>Em todo emaranhado existe uma ponta. Nosso trabalho é encontrar essa ponta e puxar.</h2>
          </div>
        </section>

        <section id="tres-provas" className="trecho provas">
          <div className="miolo">
            <span className="rotulo">Três provas</span>
            <h2>Três operações diferentes. O mesmo fio.</h2>
          </div>
          <Prova id="agroflow" />
          <Prova id="crm-os" />
          <Prova id="church-manager" />
        </section>

        <section id="em-operacao" className="trecho">
          <div className="miolo">
            <span className="rotulo">Em operação</span>
            <h2>O que já está rodando.</h2>
            <div className="fatos">
              {Object.values(PRODUTOS).map(p => (
                <div key={p.id} style={{ ['--cor' as string]: p.cor }}>
                  <h3>{p.nome}</h3>
                  <ul>{p.fatos.map(f => <li key={f}>{f}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="como-nasce" className="trecho">
          <div className="miolo">
            <span className="rotulo">Como nasce</span>
            <h2>Uma pessoa decide. Um motor executa e confere.</h2>
            <ol className="decisoes">
              {DECISOES.map(d => (
                <li key={d.etapa}>
                  <h3>{d.etapa}</h3>
                  <p><strong>Quem decide.</strong> {d.decide}</p>
                  <p><strong>Quem executa.</strong> {d.executa}</p>
                </li>
              ))}
            </ol>
            <Link to="/p/metodo" className="botao vazado">Ver o método completo</Link>
          </div>
        </section>

        <section id="depois-da-entrega" className="trecho">
          <div className="miolo">
            <span className="rotulo">Depois da entrega</span>
            <h2>O fio continua.</h2>
            <dl className="respostas">
              {RESPOSTAS.map(r => (<div key={r.pergunta}><dt>{r.pergunta}</dt><dd>{r.resposta}</dd></div>))}
            </dl>
          </div>
        </section>

        <section id="seu-fio" className="trecho fecho">
          <div className="miolo">
            <span className="rotulo">O seu fio</span>
            <h2>Realize mais, naturalmente.</h2>
            <p className="apoio">Em menos de um minuto, monte o retrato da sua operação e veja por onde começar.</p>
            <div className="acoes">
              <Link to="/p/mapa" className="botao">Montar o mapa da minha operação</Link>
              <a href={LINK_WHATSAPP} target="_blank" rel="noreferrer" className="botao vazado">Falar pelo WhatsApp</a>
              <a href={LINK_AGENDA} target="_blank" rel="noreferrer" className="botao vazado">Marcar uma conversa</a>
            </div>
            <p className="assinatura">Paulo Kuster, fundador</p>
          </div>
        </section>
      </main>
    </>
  );
}
