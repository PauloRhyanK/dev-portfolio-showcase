import { useSearchParams } from 'react-router-dom';
import { PRODUTOS } from '../lib/conteudo/produtos';
import { Fio } from '../lib/fio/Fio';
import './home.css';
import './sistema-visual.css';

const PARES = [
  { id: 'a', nome: 'Bricolage Grotesque + Instrument Sans' },
  { id: 'b', nome: 'Archivo + Archivo' },
  { id: 'c', nome: 'Schibsted Grotesk + Instrument Sans' },
];

const CORES = [
  { nome: 'Fundo', valor: '#E6ECE9' },
  { nome: 'Tinta', valor: '#0F2420' },
  ...Object.values(PRODUTOS).flatMap(p => [{ nome: `${p.nome}: fio`, valor: p.cor }, { nome: `${p.nome}: texto`, valor: p.corTexto }]),
];

export function SistemaVisual() {
  const [parametros, definir] = useSearchParams();
  const atual = parametros.get('tipo') ?? 'a';
  return (
    <main className="miolo sistema">
      <span className="rotulo">Sistema visual · para escolher vendo</span>
      <h1>O complexo, naturalmente simples.</h1>
      <div className="acoes" role="group" aria-label="Par de fontes">
        {PARES.map(p => (
          <button key={p.id} type="button" className={`botao ${atual === p.id ? '' : 'vazado'}`} aria-pressed={atual === p.id} onClick={() => definir({ tipo: p.id })}>{p.nome}</button>
        ))}
      </div>

      <section>
        <h2>Escala tipográfica</h2>
        <h3>Título de bloco, em peso leve e corpo grande</h3>
        <p>Texto corrido. Frases curtas, na segunda pessoa, com o vocabulário de quem cuida da operação. 680 pedidos, 9.287 mensagens, 100% e 70%.</p>
        <span className="rotulo">Rótulo em caixa alta</span>
      </section>

      <section>
        <h2>Cores</h2>
        <ul className="cores">
          {CORES.map(c => (<li key={c.nome}><i style={{ background: c.valor }} /><strong>{c.nome}</strong><code>{c.valor}</code></li>))}
        </ul>
      </section>

      <section>
        <h2>A família dos produtos</h2>
        <div className="familia">
          {Object.values(PRODUTOS).map(p => (
            <div key={p.id}>
              <Fio className="fio-amostra" trilha={[{ em: 0, forma: p.forma }, { em: 1, forma: p.forma }]} progresso={1} cor={p.cor} vertical={false} />
              <h3 style={{ color: p.corTexto }}>{p.nome}</h3>
              <p>{p.promessa}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
