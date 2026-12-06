import { Sinal } from './Sinal';

/** Legenda de sistema: hora, o que é e de onde vem. */
export function Legenda({ hora, texto, origem }: { hora: string; texto: string; origem: string }) {
  return (
    <figcaption className="legenda-sis">
      <span>{hora}</span>
      <span>{texto}</span>
      <span>{origem}</span>
    </figcaption>
  );
}

const LINHAS_FOLHA: [string, string, string, string][] = [
  ['Mercado Aurora', '40', '40', '20'],
  ['Quitanda da Praça', '10', '20', '5'],
  ['Empório Sol', '', '10', ''],
  ['Restaurante Maré', '5', '', '5'],
];

/** Reconstituição de uma folha de separação por rota, com nomes fictícios. */
export function FolhaDePapel() {
  return (
    <figure className="objeto folha" data-paralaxe="14">
      <div className="folha-papel" data-recorte>
        <table>
          <thead>
            <tr><th scope="col">15/11</th><th scope="col" className="amarelo">TC</th><th scope="col" className="azul">TG</th><th scope="col">Rota</th></tr>
          </thead>
          <tbody>
            {LINHAS_FOLHA.map(([cliente, a, b, c]) => (
              <tr key={cliente}><th scope="row">{cliente}</th><td>{a}</td><td>{b}</td><td>{c}</td></tr>
            ))}
            <tr className="total"><th scope="row">Total</th><td>55</td><td><s>60</s><em>70</em></td><td>30</td></tr>
          </tbody>
        </table>
        <svg className="rabisco" viewBox="0 0 120 40" aria-hidden="true"><path d="M4 30c8-18 14 12 22-6s10 14 20-4 12 10 22-2 14 8 24-6 14 6 22-4" fill="none" stroke="#2A3B8F" strokeWidth="1.6" strokeLinecap="round" /></svg>
        <span className="a-mao">conferir c/ Zé</span>
      </div>
      <Legenda hora="05:12" texto="folha de separação" origem="papel · reconstituição" />
    </figure>
  );
}

export function Conversa() {
  return (
    <figure className="objeto conversa-obj" data-paralaxe="-8">
      <div className="conversa-cartao" data-recorte>
        <p className="bolha"><span className="onda" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ height: `${28 + ((i * 37) % 60)}%` }} />)}</span><small>0:42</small></p>
        <p className="bolha texto">e a couve, aquele de sempre</p>
      </div>
      <Legenda hora="05:13" texto="conversa" origem="WhatsApp · exemplo" />
    </figure>
  );
}

const PEDIDO: [string, string, boolean][] = [
  ['alface crespa', '12 cx', true],
  ['rúcula', '8 cx', true],
  ['cebolinha', '10 mç', true],
  ['couve', '6 cx', false],
];

export function TelaPedido() {
  return (
    <figure className="objeto tela" data-paralaxe="6">
      <div className="tela-janela" data-recorte>
        <header><Sinal de="agroflow" tamanho={22} /><span>Pedido · Mercado Aurora</span><b>conferido</b></header>
        <ul>
          {PEDIDO.map(([produto, qtd, ok]) => (
            <li key={produto} data-ok={ok}><span>{produto}</span><strong>{qtd}</strong></li>
          ))}
        </ul>
        <footer><span>4 itens</span><span>pronto para o sistema</span></footer>
      </div>
      <Legenda hora="05:14" texto="pedido conferido" origem="AgroFlow · exemplo" />
    </figure>
  );
}
