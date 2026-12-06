import { Link } from 'react-router-dom';
import { Cabecalho } from '../componentes/Cabecalho';
import './home.css';
import './metodo.css';

const PESSOA = 'Uma pessoa';
const ETAPAS: { nome: string; resumo: string; executa: string }[] = [
  { nome: 'Compreensão do negócio', resumo: 'Entender como a operação funciona de verdade, com quem vive nela.', executa: 'Uma pessoa, com apoio do motor' },
  { nome: 'Investigação dos problemas', resumo: 'Separar o que incomoda do que realmente trava a operação.', executa: 'Uma pessoa, com apoio do motor' },
  { nome: 'Planejamento estratégico', resumo: 'Escolher por onde começar e o que fica para depois.', executa: 'Uma pessoa, com apoio do motor' },
  { nome: 'Definição do produto', resumo: 'Decidir o que o produto faz e, principalmente, o que não faz.', executa: 'Uma pessoa, com apoio do motor' },
  { nome: 'Prototipação', resumo: 'Mostrar a ideia funcionando antes de construir de verdade.', executa: 'O motor, com conferência' },
  { nome: 'Arquitetura tecnológica', resumo: 'Desenhar a base para que o produto aguente crescer.', executa: 'O motor, com conferência' },
  { nome: 'Desenvolvimento', resumo: 'Construir em partes pequenas, cada uma revisada antes da seguinte.', executa: 'O motor, com conferência' },
  { nome: 'Validação e qualidade', resumo: 'Testar a cada mudança e conferir na operação real.', executa: 'O motor, com conferência' },
  { nome: 'Implantação', resumo: 'Entrar na operação aos poucos, acompanhando cada passo.', executa: 'O motor, com conferência' },
  { nome: 'Evolução contínua', resumo: 'Transformar o que a operação pede em melhoria do produto.', executa: 'O motor, com conferência' },
];

export function Metodo() {
  return (
    <>
      <Cabecalho />
      <main className="metodo">
        <section id="tese" className="trecho abertura">
          <div className="miolo">
            <span className="rotulo">Método</span>
            <h1>Como um problema vira produto.</h1>
            <p className="apoio">Em cada etapa, uma pessoa decide. Um motor de IA, construído por nós, executa e confere. É assim que os nossos três produtos nasceram.</p>
          </div>
        </section>
        <section id="etapas" className="trecho">
          <div className="miolo">
            <span className="rotulo">As dez etapas</span>
            <ol className="etapas">
              {ETAPAS.map((e, i) => (
                <li key={e.nome} data-etapa={i + 1}>
                  <span className="numero">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{e.nome}</h3>
                    <p>{e.resumo}</p>
                  </div>
                  <dl>
                    <div data-papel="decide"><dt>Quem decide</dt><dd>{PESSOA}</dd></div>
                    <div data-papel="executa"><dt>Quem executa</dt><dd>{e.executa}</dd></div>
                  </dl>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="depois" className="trecho fecho">
          <div className="miolo">
            <span className="rotulo">Depois da entrega</span>
            <h2>O mesmo motor desenvolve e atende.</h2>
            <p className="apoio">As melhorias e o suporte passam pelo mesmo caminho da construção: o motor prepara, uma pessoa aprova.</p>
            <div className="acoes"><Link to="/p/mapa" className="botao">Montar o mapa da minha operação</Link></div>
          </div>
        </section>
      </main>
    </>
  );
}
