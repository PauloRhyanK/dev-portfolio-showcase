import type { ReactNode } from 'react';
import type { IdProduto } from '../lib/conteudo/produtos';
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

function Papel({ children, legenda }: { children: ReactNode; legenda: ReactNode }) {
  return (
    <figure className="objeto peca-papel" data-paralaxe="14">
      <div className="folha-papel" data-recorte>{children}</div>
      {legenda}
    </figure>
  );
}

function Janela({ de, titulo, estado, linhas, pe, legenda }: { de: IdProduto; titulo: string; estado: string; linhas: [string, string, boolean][]; pe: [string, string]; legenda: ReactNode }) {
  return (
    <figure className="objeto peca-tela" data-paralaxe="6">
      <div className="tela-janela" data-recorte>
        <header><Sinal de={de} tamanho={22} /><span>{titulo}</span><b>{estado}</b></header>
        <ul>{linhas.map(([a, b, destaque]) => (<li key={a} data-destaque={destaque}><span>{a}</span><strong>{b}</strong></li>))}</ul>
        <footer><span>{pe[0]}</span><span>{pe[1]}</span></footer>
      </div>
      {legenda}
    </figure>
  );
}

const RABISCO = 'M4 30c8-18 14 12 22-6s10 14 20-4 12 10 22-2 14 8 24-6 14 6 22-4';

/** Reconstituição de uma folha de separação por rota, com nomes fictícios. */
export function FolhaDePapel() {
  const linhas: [string, string, string, string][] = [['Mercado Aurora', '40', '40', '20'], ['Quitanda da Praça', '10', '20', '5'], ['Empório Sol', '', '10', ''], ['Restaurante Maré', '5', '', '5']];
  return (
    <Papel legenda={<Legenda hora="05:12" texto="folha de separação" origem="papel · reconstituição" />}>
      <table>
        <thead><tr><th scope="col">15/11</th><th scope="col" className="amarelo">TC</th><th scope="col" className="azul">TG</th><th scope="col">Rota</th></tr></thead>
        <tbody>
          {linhas.map(([cliente, a, b, c]) => (<tr key={cliente}><th scope="row">{cliente}</th><td>{a}</td><td>{b}</td><td>{c}</td></tr>))}
          <tr className="total"><th scope="row">Total</th><td>55</td><td><s>60</s><em>70</em></td><td>30</td></tr>
        </tbody>
      </table>
      <svg className="rabisco" viewBox="0 0 120 40" aria-hidden="true"><path d={RABISCO} fill="none" stroke="#2A3B8F" strokeWidth="1.6" strokeLinecap="round" /></svg>
      <span className="a-mao">conferir c/ Zé</span>
    </Papel>
  );
}

export function Conversa() {
  return (
    <figure className="objeto peca-conversa" data-paralaxe="-8">
      <div className="conversa-cartao" data-recorte>
        <p className="bolha"><span className="onda" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ height: `${28 + ((i * 37) % 60)}%` }} />)}</span><small>0:42</small></p>
        <p className="bolha texto">e a couve, aquele de sempre</p>
      </div>
      <Legenda hora="05:13" texto="conversa" origem="WhatsApp · exemplo" />
    </figure>
  );
}

export function TelaPedido() {
  return (
    <Janela de="agroflow" titulo="Pedido · Mercado Aurora" estado="conferido" pe={['4 itens', 'pronto para o sistema']}
      linhas={[['alface crespa', '12 cx', false], ['rúcula', '8 cx', false], ['cebolinha', '10 mç', false], ['couve', '6 cx', true]]}
      legenda={<Legenda hora="05:14" texto="pedido conferido" origem="AgroFlow · exemplo" />} />
  );
}

/** Reconstituição de uma planilha de contatos de vendas. */
function Planilha() {
  const linhas: [string, string, string][] = [['Marina', 'ligou 2x', 'retornar?'], ['Otávio', 'proposta', ''], ['Marina (2)', 'duplicado', ''], ['Helena', 'sumiu', 'desde 03/11']];
  return (
    <Papel legenda={<Legenda hora="08:40" texto="planilha de contatos" origem="tela impressa · reconstituição" />}>
      <table className="planilha">
        <thead><tr><th scope="col">Nome</th><th scope="col" className="azul">Situação</th><th scope="col">Obs.</th></tr></thead>
        <tbody>{linhas.map(([a, b, c]) => (<tr key={a}><th scope="row">{a}</th><td className={b === 'duplicado' ? 'amarelo' : undefined}>{b}</td><td>{c}</td></tr>))}</tbody>
      </table>
      <svg className="rabisco" viewBox="0 0 120 40" aria-hidden="true"><path d={RABISCO} fill="none" stroke="#2A3B8F" strokeWidth="1.6" strokeLinecap="round" /></svg>
      <span className="a-mao">quem fala com ela?</span>
    </Papel>
  );
}

function TelaFunil() {
  return (
    <Janela de="crm-os" titulo="Oportunidade · Marina" estado="etapa 3 de 8" pe={['1 pessoa, sem duplicado', 'histórico junto']}
      linhas={[['primeiro contato', 'feito', false], ['reunião marcada', 'feito', false], ['proposta', 'agora', true], ['próxima tarefa', 'retorno em 2 dias', true]]}
      legenda={<Legenda hora="08:41" texto="oportunidade no funil" origem="CRM OS · exemplo" />} />
  );
}

/** Reconstituição de um roteiro de culto em papel. */
function RoteiroEmPapel() {
  const linhas: [string, string][] = [['19:00', 'Abertura'], ['19:05', 'Louvor · 3 músicas'], ['19:25', 'Avisos'], ['19:30', 'Palavra'], ['20:15', 'Oferta e encerramento']];
  return (
    <Papel legenda={<Legenda hora="sáb 22:10" texto="roteiro do culto" origem="papel · reconstituição" />}>
      <table className="roteiro-papel">
        <thead><tr><th scope="col" className="amarelo">Hora</th><th scope="col">Domingo · noite</th></tr></thead>
        <tbody>{linhas.map(([h, o], i) => (<tr key={h}><td>{h}</td><th scope="row">{i === 1 ? <><s>3 músicas</s> Louvor</> : o}</th></tr>))}</tbody>
      </table>
      <svg className="rabisco" viewBox="0 0 120 40" aria-hidden="true"><path d={RABISCO} fill="none" stroke="#2A3B8F" strokeWidth="1.6" strokeLinecap="round" /></svg>
      <span className="a-mao">trocar a 2ª música</span>
    </Papel>
  );
}

function TelaCulto() {
  return (
    <Janela de="church-manager" titulo="Culto · domingo, noite" estado="roteiro pronto" pe={['a partir de um modelo', 'músicas na ordem']}
      linhas={[['Abertura', '19:00', false], ['Louvor', '3 músicas', true], ['Palavra', 'slides gerados', true], ['Check-in do evento', 'na entrada', false]]}
      legenda={<Legenda hora="sáb 22:12" texto="roteiro no painel" origem="Church Manager · exemplo" />} />
  );
}

/** O par "antes e depois" de cada produto: o objeto real e a tela que o resolve. */
export function Pecas({ de }: { de: IdProduto }) {
  if (de === 'agroflow') return <><FolhaDePapel /><Conversa /><TelaPedido /></>;
  if (de === 'crm-os') return <><Planilha /><TelaFunil /></>;
  return <><RoteiroEmPapel /><TelaCulto /></>;
}
