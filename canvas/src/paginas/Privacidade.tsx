import { Pagina } from '@site/componentes/Pagina';

export function Privacidade() {
  return (
    <Pagina>
      <main className="dir-bloco texto-corrido">
        <p className="sis">privacidade · rascunho do protótipo</p>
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
        <p>Enquanto você não envia, as respostas do mapa ficam salvas apenas no seu navegador.</p>
        <h2>Medição</h2>
        <p>O site conta visitas e etapas do mapa sem cookies de rastreamento e sem identificar você.</p>
        <p className="sis">o texto final é revisado antes do lançamento</p>
      </main>
    </Pagina>
  );
}
