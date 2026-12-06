import { Link } from 'react-router-dom';
import { LINK_AGENDA, LINK_WHATSAPP } from '@site/lib/conteudo/contato';
import { PRODUTOS, type IdProduto } from '@site/lib/conteudo/produtos';
import { Acompanhamento } from '@site/componentes/Acompanhamento';
import { Fluxo } from '@site/componentes/fluxo/Fluxo';
import { ANTES_E_DEPOIS } from '@site/componentes/fluxo/fluxos';
import { ModoDemo } from '@site/componentes/ModoDemo';
import { Pagina } from '@site/componentes/Pagina';
import { Print } from '@site/componentes/Print';

const TIPO_DO_MAPA: Record<IdProduto, string> = { agroflow: 'agro', 'crm-os': 'crm', 'church-manager': 'church' };
const TELA_DE_CAPA: Record<IdProduto, string> = { agroflow: 'pedidos', 'crm-os': 'funil', 'church-manager': 'ponte-ao-vivo' };

const Certo = () => <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

export function Produto({ id }: { id: IdProduto }) {
  const p = PRODUTOS[id];
  const capa = p.telas.find(t => t.id === TELA_DE_CAPA[id])!;
  const fluxo = ANTES_E_DEPOIS[id];
  return (
    <Pagina produto={p} escuro>
      <main className="produto">
        <section id="promessa" className="prod-hero">
          <div className="prod-hero-texto">
            <p className="prova-nome" data-reveal>{p.nome}</p>
            <h1 data-palavras data-primeiro>{p.promessa}</h1>
            <p className="prova-para" data-reveal>{p.paraQuem}</p>
            <a className="botao claro" href="#demonstracao" data-reveal>Ver por dentro</a>
          </div>
          <div className="prod-capa"><Print tela={capa} produto={p.nome} paralaxe={4} prioridade /></div>
        </section>

        <section id="no" className="dir-bloco prod-no">
          <h2 data-palavras>Antes e depois.</h2>
          <div className="bloco-inteiro" data-reveal><Fluxo id={`antes-${id}`} {...fluxo} /></div>
        </section>

        <section id="demonstracao" className="dir-bloco papel">
          <h2 data-palavras>Por dentro do {p.nome}.</h2>
          <div className="bloco-inteiro" data-reveal><ModoDemo produto={p} /></div>
        </section>

        <section id="hoje-e-a-caminho" className="dir-bloco">
          <h2 data-palavras>O que ele faz.</h2>
          <ul className="funcoes bloco-inteiro" aria-label="Funções prontas">
            {p.funcoes.map(f => <li key={f} data-reveal><Certo />{f}</li>)}
          </ul>
          {p.aCaminho.length > 0 && (
            <ul className="funcoes a-caminho bloco-inteiro" aria-label="A caminho">
              <li className="sis" aria-hidden="true">a caminho</li>
              {p.aCaminho.map(f => <li key={f} data-reveal>{f}</li>)}
            </ul>
          )}
        </section>

        <section id="implantacao" className="dir-bloco papel">
          <h2 data-palavras>Como é começar.</h2>
          <div className="bloco-inteiro"><Acompanhamento /></div>
        </section>

        <section id="conversa" className="dir-fecho">
          <h2 data-palavras>Serve para a sua operação?</h2>
          <div className="acoes" data-reveal>
            <Link className="botao claro" to={`/p/mapa?tipo=${TIPO_DO_MAPA[id]}`}>Montar o mapa da minha operação</Link>
            <a href={LINK_WHATSAPP} target="_blank" rel="noreferrer" className="botao vazado claro">Falar pelo WhatsApp</a>
            <a href={LINK_AGENDA} target="_blank" rel="noreferrer" className="botao vazado claro">Marcar uma conversa</a>
          </div>
        </section>
      </main>
    </Pagina>
  );
}
