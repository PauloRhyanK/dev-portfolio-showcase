import { Link } from 'react-router-dom';
import { Pagina } from '../site/Pagina';

const ETAPAS: { nome: string; resumo: string; executa: string }[] = [
  { nome: 'Compreensão do negócio', resumo: 'Entender como a operação funciona de verdade, com quem vive nela.', executa: 'uma pessoa, com apoio do motor' },
  { nome: 'Investigação dos problemas', resumo: 'Separar o que incomoda do que realmente trava a operação.', executa: 'uma pessoa, com apoio do motor' },
  { nome: 'Planejamento estratégico', resumo: 'Escolher por onde começar e o que fica para depois.', executa: 'uma pessoa, com apoio do motor' },
  { nome: 'Definição do produto', resumo: 'Decidir o que o produto faz e, principalmente, o que não faz.', executa: 'uma pessoa, com apoio do motor' },
  { nome: 'Prototipação', resumo: 'Mostrar a ideia funcionando antes de construir de verdade.', executa: 'o motor, com conferência' },
  { nome: 'Arquitetura tecnológica', resumo: 'Desenhar a base para que o produto aguente crescer.', executa: 'o motor, com conferência' },
  { nome: 'Desenvolvimento', resumo: 'Construir em partes pequenas, cada uma revisada antes da seguinte.', executa: 'o motor, com conferência' },
  { nome: 'Validação e qualidade', resumo: 'Testar a cada mudança e conferir na operação real.', executa: 'o motor, com conferência' },
  { nome: 'Implantação', resumo: 'Entrar na operação aos poucos, acompanhando cada passo.', executa: 'o motor, com conferência' },
  { nome: 'Evolução contínua', resumo: 'Transformar o que a operação pede em melhoria do produto.', executa: 'o motor, com conferência' },
];

export function Metodo() {
  return (
    <Pagina>
      <main className="metodo">
        <section id="tese" className="dir-bloco metodo-topo">
          <p className="sis" data-reveal>método <i /> dez etapas</p>
          <h1 data-palavras data-primeiro>Como um problema vira produto.</h1>
          <p className="dir-apoio" data-reveal>Em cada etapa, uma pessoa decide. Um motor de IA, construído por nós, executa e confere.</p>
          <p className="gente" data-reveal>“Quem responde pelo meu sistema?” Sempre uma pessoa.</p>
        </section>
        <section id="etapas" className="dir-bloco papel">
          <ol className="etapas">
            {ETAPAS.map((e, i) => (
              <li key={e.nome} data-etapa={i + 1} data-reveal>
                <span className="sis">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{e.nome}</h3>
                  <p>{e.resumo}</p>
                </div>
                <dl>
                  <div data-papel="decide"><dt className="sis">quem decide</dt><dd className="gente">Uma pessoa</dd></div>
                  <div data-papel="executa"><dt className="sis">quem executa</dt><dd className="sis">{e.executa}</dd></div>
                </dl>
              </li>
            ))}
          </ol>
        </section>
        <section id="depois" className="dir-fecho">
          <p className="sis" data-reveal>depois da entrega <i /> o mesmo caminho</p>
          <h2 data-palavras>O mesmo motor desenvolve e atende.</h2>
          <p className="dir-apoio" data-reveal>As melhorias e o suporte passam pelo mesmo caminho da construção: o motor prepara, uma pessoa aprova.</p>
          <div className="acoes" data-reveal><Link to="/p/mapa" className="botao claro">Montar o mapa da minha operação</Link></div>
        </section>
      </main>
    </Pagina>
  );
}
