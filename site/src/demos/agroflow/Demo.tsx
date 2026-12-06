import { useReducer } from 'react';
import { CONVERSA, PEDIDO_INICIAL } from './exemplo';
import { reduzir, totalPorProduto } from './maquina';
import './demo.css';

const TIPO = { texto: 'Texto', audio: 'Áudio transcrito', foto: 'Foto lida' } as const;

export function Demo({ compacta = false }: { compacta?: boolean }) {
  const [estado, despachar] = useReducer(reduzir, PEDIDO_INICIAL);
  const temDuvida = estado.linhas.some(l => l.situacao === 'duvida');
  return (
    <div className="demo-agro">
      <span className="exemplo aviso-demo">dados demonstrativos</span>
      <div className="demo-colunas">
        <div className="conversa" aria-label="Conversa no WhatsApp">
          <span className="rotulo">Conversa</span>
          {CONVERSA.map(m => (
            <p key={m.texto} className="balao"><small>{TIPO[m.tipo]}</small>{m.texto}</p>
          ))}
        </div>
        <div className="pedido" aria-label="Pedido montado">
          <span className="rotulo">Pedido montado</span>
          <ul>
            {estado.linhas.map((l, i) => (
              <li key={l.produto} data-situacao={l.situacao}>
                <span>{l.produto}</span>
                {l.situacao === 'conferido' ? (
                  <strong>{l.quantidade} {l.unidade}</strong>
                ) : (
                  <span className="duvida">
                    <em>{l.pergunta}</em>
                    <button type="button" className="botao" onClick={() => despachar({ tipo: 'resolver', indice: i, quantidade: 6 })}>Responder: 6 caixas</button>
                  </span>
                )}
              </li>
            ))}
          </ul>
          {!compacta && estado.fase === 'conferindo' && (
            <button type="button" className="botao" disabled={temDuvida} onClick={() => despachar({ tipo: 'confirmar' })}>Confirmar pedido</button>
          )}
          {!compacta && estado.fase === 'confirmado' && (
            <button type="button" className="botao" onClick={() => despachar({ tipo: 'enviar' })}>Enviar para o sistema da empresa</button>
          )}
          {!compacta && estado.fase === 'enviado' && <p className="aviso">Pedido gravado no sistema da empresa.</p>}
        </div>
      </div>
      {!compacta && estado.fase === 'enviado' && (
        <div className="demo-colunas depois">
          <div>
            <h3>Compra por produto</h3>
            <table>
              <thead><tr><th scope="col">Produto</th><th scope="col">Quantidade</th><th scope="col">Unidade</th></tr></thead>
              <tbody>{totalPorProduto(estado.linhas).map(t => (<tr key={t.produto}><td>{t.produto}</td><td>{t.quantidade}</td><td>{t.unidade}</td></tr>))}</tbody>
            </table>
          </div>
          <div>
            <h3>Mapa de carregamento</h3>
            <p className="rotulo">Rota 1 · um cliente</p>
            <ol className="carga">{estado.linhas.map(l => <li key={l.produto}>{l.quantidade} {l.unidade} de {l.produto}</li>)}</ol>
          </div>
        </div>
      )}
    </div>
  );
}
