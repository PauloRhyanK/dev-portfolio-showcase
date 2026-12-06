import { Link } from 'react-router-dom';
import { Acompanhamento } from '../site/Acompanhamento';
import { Fluxo } from '../site/fluxo/Fluxo';
import { FLUXO_METODO } from '../site/fluxo/fluxos';
import { Pagina } from '../site/Pagina';

export function Metodo() {
  return (
    <Pagina>
      <main className="metodo">
        <section id="tese" className="dir-bloco metodo-topo">
          <h1 data-palavras data-primeiro>Uma pessoa decide. Um motor executa.</h1>
          <p className="dir-apoio" data-reveal>É assim que um problema vira produto.</p>
        </section>
        <section id="etapas" className="dir-bloco papel">
          <div className="bloco-inteiro" data-reveal><Fluxo id="metodo" {...FLUXO_METODO} /></div>
          <ul className="legenda-fluxo bloco-inteiro" aria-hidden="true">
            <li data-tom="pessoa">uma pessoa decide</li>
            <li data-tom="motor">o motor executa e confere</li>
          </ul>
        </section>
        <section id="depois" className="dir-bloco">
          <h2 data-palavras>E depois de entrar no ar.</h2>
          <div className="bloco-inteiro"><Acompanhamento /></div>
        </section>
        <section id="chamada" className="dir-fecho">
          <h2 data-palavras>Vamos olhar a sua operação?</h2>
          <div className="acoes" data-reveal><Link to="/p/mapa" className="botao claro">Montar o mapa da minha operação</Link></div>
        </section>
      </main>
    </Pagina>
  );
}
