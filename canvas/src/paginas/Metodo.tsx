import { Link } from 'react-router-dom';
import { LINK_WHATSAPP } from '@site/lib/conteudo/contato';
import { Acompanhamento } from '@site/componentes/Acompanhamento';
import { Ciclo } from '@site/componentes/fluxo/Ciclo';
import { Pagina } from '@site/componentes/Pagina';

export function Metodo() {
  return (
    <Pagina>
      <main className="metodo">
        <section id="tese" className="dir-bloco metodo-topo">
          <h1 data-palavras data-primeiro>Um ciclo que não para.</h1>
          <p className="dir-apoio" data-reveal>Você decide cada passo com a gente. Nossa IA faz o trabalho pesado.</p>
        </section>
        <section id="etapas" className="dir-bloco papel">
          <div className="bloco-inteiro" data-reveal><Ciclo id="metodo" /></div>
        </section>
        <section id="depois" className="dir-bloco">
          <h2 data-palavras>Como é começar.</h2>
          <div className="bloco-inteiro"><Acompanhamento /></div>
        </section>
        <section id="chamada" className="dir-fecho">
          <h2 data-palavras>Vamos olhar a sua operação?</h2>
          <div className="acoes" data-reveal>
            <a href={LINK_WHATSAPP} target="_blank" rel="noreferrer" className="botao claro">Falar pelo WhatsApp</a>
            <Link to="/p/mapa" className="botao vazado claro">Montar o mapa da minha operação</Link>
          </div>
        </section>
      </main>
    </Pagina>
  );
}
