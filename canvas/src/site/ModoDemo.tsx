import { useRef, useState } from 'react';
import { Demo } from '../demos/agroflow/Demo';
import type { Produto } from '../lib/conteudo/produtos';
import './modo-demo.css';

/** Modo demonstração: as telas reais do produto, uma por vez, com dados de exemplo. */
export function ModoDemo({ produto }: { produto: Produto }) {
  const [i, definir] = useState(0);
  const ampliada = useRef<HTMLDialogElement>(null);
  const telas = produto.telas;
  const tela = telas[i];
  const ir = (n: number) => definir(Math.min(Math.max(n, 0), telas.length - 1));
  const aoTeclar = (ev: React.KeyboardEvent) => {
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowRight') { ev.preventDefault(); ir(i + 1); }
    if (ev.key === 'ArrowUp' || ev.key === 'ArrowLeft') { ev.preventDefault(); ir(i - 1); }
  };

  return (
    <div className="modo-demo">
      <header className="demo-barra">
        <span className="sis">modo demonstração · {produto.nome}</span>
        <span className="sis">dados de exemplo</span>
      </header>
      <div className="demo-corpo">
        <div className="demo-lista" role="tablist" aria-label={`Telas do ${produto.nome}`} aria-orientation="vertical" onKeyDown={aoTeclar}>
          {telas.map((t, n) => (
            <button key={t.id} type="button" role="tab" id={`aba-${produto.id}-${t.id}`} aria-selected={n === i} aria-controls={`painel-${produto.id}`} tabIndex={n === i ? 0 : -1} onClick={() => definir(n)}>
              <span className="sis">{String(n + 1).padStart(2, '0')}</span>
              <span>{t.nome}</span>
              {t.emDesenvolvimento && <small className="sis">em desenvolvimento</small>}
            </button>
          ))}
        </div>
        <div className="demo-painel" role="tabpanel" id={`painel-${produto.id}`} aria-labelledby={`aba-${produto.id}-${tela.id}`}>
          <p className="demo-descricao">{tela.descricao}</p>
          {tela.src ? (
            <button type="button" className="demo-tela" onClick={() => ampliada.current?.showModal()} aria-label={`Ampliar a tela ${tela.nome}`}>
              <img key={tela.src} src={tela.src} alt={`Tela do ${produto.nome}: ${tela.nome}. ${tela.descricao}`} width={tela.largura} height={tela.altura} />
              <span className="sis">ampliar</span>
            </button>
          ) : (
            <Demo />
          )}
          <div className="demo-passos">
            <button type="button" className="botao vazado" disabled={i === 0} onClick={() => ir(i - 1)}>Tela anterior</button>
            <span className="sis" aria-live="polite">Tela {i + 1} de {telas.length}</span>
            <button type="button" className="botao" disabled={i === telas.length - 1} onClick={() => ir(i + 1)}>Próxima tela</button>
          </div>
        </div>
      </div>
      <dialog ref={ampliada} className="demo-ampliada" aria-label={`${produto.nome}: ${tela.nome}`} onClick={ev => { if (ev.target === ev.currentTarget) ampliada.current?.close(); }}>
        {tela.src && <img src={tela.src} alt={`Tela do ${produto.nome}: ${tela.nome}`} width={tela.largura} height={tela.altura} />}
        <form method="dialog"><button className="botao claro">Fechar</button></form>
      </dialog>
    </div>
  );
}
