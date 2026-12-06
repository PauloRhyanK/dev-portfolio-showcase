import { Cabecalho } from '../componentes/Cabecalho';
import './home.css';
import './metodo.css';

export function Privacidade() {
  return (
    <>
      <Cabecalho />
      <main className="miolo texto-corrido">
        <span className="rotulo">Privacidade</span>
        <h1>O que fazemos com os seus dados.</h1>
        <h2>O que coletamos</h2>
        <ul>
          <li>Seu nome, se você informar.</li>
          <li>Seu WhatsApp ou e-mail.</li>
          <li>As respostas do mapa da operação: tipo de empresa, o que trava e o número de pessoas.</li>
        </ul>
        <h2>Para que usamos</h2>
        <p>Só para responder ao seu contato. Não vendemos nem repassamos esses dados.</p>
        <h2>Antes do envio</h2>
        <p>Enquanto você não envia, o mapa fica salvo apenas no seu navegador. Nada chega até nós.</p>
        <h2>Medição</h2>
        <p>O site conta visitas e etapas do mapa sem cookies de rastreamento e sem identificar você.</p>
        <p className="exemplo">Rascunho do protótipo. O texto final é revisado antes do lançamento.</p>
      </main>
    </>
  );
}
