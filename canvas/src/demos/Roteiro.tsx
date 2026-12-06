import { useState } from 'react';
import type { Passo } from './roteiros';
import './roteiro.css';

/** Storyboard clicável: fica no lugar das demonstrações que serão construídas na fase 3. */
export function Roteiro({ passos }: { passos: Passo[] }) {
  const [i, definir] = useState(0);
  return (
    <div className="roteiro">
      <span className="exemplo">roteiro da demonstração</span>
      <ol className="roteiro-trilho" aria-label="Passos da demonstração">
        {passos.map((p, n) => <li key={p.titulo} aria-current={n === i ? 'step' : undefined}>{n + 1}</li>)}
      </ol>
      <div className="roteiro-passo" aria-live="polite">
        <span className="rotulo">Passo {i + 1} de {passos.length}</span>
        <h3>{passos[i].titulo}</h3>
        <p>{passos[i].descricao}</p>
      </div>
      <div className="acoes">
        <button type="button" className="botao vazado" disabled={i === 0} onClick={() => definir(i - 1)}>Anterior</button>
        <button type="button" className="botao" disabled={i === passos.length - 1} onClick={() => definir(i + 1)}>Próximo</button>
      </div>
    </div>
  );
}
