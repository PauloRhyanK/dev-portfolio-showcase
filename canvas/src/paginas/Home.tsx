import { useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Demo } from '../demos/agroflow/Demo';
import { LINK_AGENDA, LINK_WHATSAPP } from '../lib/conteudo/contato';
import { PRODUTOS, type Produto } from '../lib/conteudo/produtos';
import { Fio } from '../lib/fio/Fio';
import type { Marco } from '../lib/fio/trilha';
import { usarProgressoDe } from '../lib/fio/usarProgressoDe';
import { FIO_COLAGEM, FIO_COLAGEM_CELULAR } from '../site/fio-colagem';
import { FioEscalado } from '../site/FioEscalado';
import { Pecas } from '../site/Objetos';
import { Pagina } from '../site/Pagina';
import { Sinal } from '../site/Sinal';

const NOS = [
  { fala: 'O pedido chegou por áudio e ninguém anotou.', origem: 'WhatsApp', hora: '05:12' },
  { fala: 'A planilha tem três versões, e cada pessoa usa uma.', origem: 'planilha', hora: '08:40' },
  { fala: 'O sistema novo não conversa com o antigo.', origem: 'dois sistemas', hora: '11:05' },
  { fala: 'Só uma pessoa sabe como tudo funciona.', origem: 'memória', hora: '17:30' },
];

const FALAS: Record<Produto['id'], string> = {
  agroflow: 'Às cinco da manhã o pedido chega por áudio. Alguém ouve, anota, digita e torce para não ter errado.',
  'crm-os': 'Cada vendedor guarda os contatos do seu jeito. A meta só aparece no fim do mês.',
  'church-manager': 'A inscrição está numa planilha, o roteiro num grupo de mensagens e os slides ficam para sábado à noite.',
};

const DECISOES = [
  { etapa: 'Entender', decide: 'Uma pessoa conversa com quem vive a operação.', executa: 'o motor organiza o que foi ouvido' },
  { etapa: 'Definir', decide: 'Uma pessoa escolhe o que o produto faz e o que não faz.', executa: 'o motor detalha telas e regras' },
  { etapa: 'Construir', decide: 'Uma pessoa aprova cada entrega.', executa: 'o motor escreve, testa e revisa' },
  { etapa: 'Validar', decide: 'Uma pessoa confere com você, na operação real.', executa: 'o motor repete os testes a cada mudança' },
  { etapa: 'Evoluir', decide: 'Uma pessoa decide a próxima melhoria.', executa: 'o motor prepara as melhorias, e o suporte passa por ele' },
];

const RESPOSTAS = [
  { pergunta: 'Quem me atende depois?', resposta: 'O suporte responde pelo mesmo motor que constrói o produto. Toda decisão tem uma pessoa responsável.' },
  { pergunta: 'O produto para no tempo?', resposta: 'Não. Cada produto roda uma operação real todos os dias, e o que ela pede vira melhoria.' },
  { pergunta: 'Como é começar?', resposta: 'Com implantação acompanhada: entramos na sua operação com você, um passo por vez.' },
];

const TRILHA_PONTA: Marco[] = [{ em: 0, forma: 'emaranhado' }, { em: 1, forma: 'linha' }];

function Prova({ p, indice }: { p: Produto; indice: number }) {
  return (
    <article className="dir-prova" style={{ '--cor': p.corClara, '--cor-texto': p.corTexto } as CSSProperties}>
      <div className="prova-texto">
        <p className="sis" data-reveal>prova 0{indice + 1} / 03 <i /> {p.cliente}</p>
        <p className="prova-nome" data-reveal><Sinal de={p.id} tamanho={48} selo />{p.nome}</p>
        <h3 className="prova-promessa" data-palavras>{p.promessa}</h3>
        <p className="gente" data-reveal>“{FALAS[p.id]}”</p>
        <p className="prova-apoio" data-reveal>{p.apoio}</p>
        <Link to={`/p/${p.id}`} className="dir-linha" data-reveal><span>Conhecer o {p.nome}</span><span aria-hidden="true">→</span></Link>
      </div>
      {p.id === 'agroflow' ? (
        <div className="prova-palco" data-reveal>
          <p className="sis">experimente <i /> responda a dúvida do pedido</p>
          <Demo compacta />
        </div>
      ) : (
        <div className="prova-palco colagem dupla"><Pecas de={p.id} /></div>
      )}
      {p.id === 'agroflow' ? (
        <dl className="prova-fatos">
          <div data-reveal><dt className="sis">pedidos</dt><dd data-contar="680">680</dd></div>
          <div data-reveal><dt className="sis">mensagens lidas</dt><dd data-contar="9287">9.287</dd></div>
          <div data-reveal><dt className="sis">acerto em PDF</dt><dd data-contar="100" data-sufixo="%">100%</dd></div>
          <div data-reveal><dt className="sis">acerto em conversa</dt><dd data-contar="70" data-sufixo="%">70%</dd></div>
        </dl>
      ) : (
        <ul className="prova-hoje">{p.hoje.slice(0, 4).map((h, i) => <li key={h} data-reveal><span className="sis">hoje 0{i + 1}</span>{h}</li>)}</ul>
      )}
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
            <p className="sis" data-reveal>nó 00 <i /> casa de produtos digitais</p>
            <h1 data-palavras data-primeiro>O complexo, naturalmente simples.</h1>
            <p className="dir-apoio" data-reveal>Construímos produtos que organizam operações inteiras. Três deles já rodam empresas reais, todos os dias.</p>
            <ul className="atalhos-hero" aria-label="Atalhos para os produtos">
              {produtos.map(p => <li key={p.id} style={{ '--cor-texto': p.corTexto } as CSSProperties}><Link to={`/p/${p.id}`}><Sinal de={p.id} tamanho={20} />{p.nome}</Link></li>)}
            </ul>
            <p className="gente" data-reveal>“O pedido chegou por áudio e ninguém anotou.”</p>
          </div>
          <div className="colagem">
            <FioEscalado className="colagem-fio largo" d={FIO_COLAGEM} fio={0.7} />
            <FioEscalado className="colagem-fio estreito" d={FIO_COLAGEM_CELULAR} fio={0.6} />
            <Pecas de="agroflow" />
          </div>
          <ul className="em-operacao" aria-label="Produtos em operação">
            {produtos.map((p, i) => (
              <li key={p.id} data-reveal style={{ '--cor-texto': p.corTexto } as CSSProperties}>
                <Link to={`/p/${p.id}`} aria-label={`${p.nome}: ${p.promessa}`}>
                  <span className="sis">0{i + 1}</span>
                  <Sinal de={p.id} tamanho={44} selo />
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

        <section className="dir-ponta" id="primeiro-fio" ref={trechoPonta}>
          <Fio className="ponta-fio" trilha={TRILHA_PONTA} progresso={progresso} cor="currentColor" vertical={false} />
          <p className="sis" data-reveal>o primeiro fio <i /> a nossa tese</p>
          <h2 data-palavras>Em todo emaranhado existe uma ponta. Nosso trabalho é encontrar essa ponta e puxar.</h2>
        </section>

        <section className="dir-provas" id="tres-provas">
          <header className="provas-cabeca">
            <p className="sis" data-reveal>três provas <i /> três operações diferentes</p>
            <h2 data-palavras>O mesmo fio, em três operações.</h2>
          </header>
          {produtos.map((p, i) => <Prova key={p.id} p={p} indice={i} />)}
        </section>

        <section className="dir-bloco papel" id="em-operacao">
          <div className="bloco-cabeca">
            <p className="sis" data-reveal>em operação <i /> fatos, sem adjetivos</p>
            <h2 data-palavras>O que já está rodando.</h2>
          </div>
          <ul className="linhas-fatos">
            {produtos.map(p => (
              <li key={p.id} data-reveal style={{ '--cor-texto': p.corTexto } as CSSProperties}>
                <Sinal de={p.id} tamanho={44} selo />
                <h3>{p.nome}</h3>
                <ul>{p.fatos.map(f => <li key={f}>{f}</li>)}</ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="dir-bloco" id="como-nasce">
          <div className="bloco-cabeca">
            <p className="sis" data-reveal>como nasce <i /> cinco pontos de decisão</p>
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
            <p className="sis" data-reveal>depois da entrega <i /> o que todo dono pergunta</p>
            <h2 data-palavras>O fio continua.</h2>
          </div>
          <dl className="perguntas">
            {RESPOSTAS.map(r => (<div key={r.pergunta} data-reveal><dt className="gente">“{r.pergunta}”</dt><dd>{r.resposta}</dd></div>))}
          </dl>
        </section>

        <section className="dir-fecho" id="seu-fio">
          <p className="sis" data-reveal>o seu fio <i /> menos de um minuto</p>
          <h2 data-palavras>Realize mais, naturalmente.</h2>
          <p className="dir-apoio" data-reveal>Monte o retrato da sua operação e veja por onde começar.</p>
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
