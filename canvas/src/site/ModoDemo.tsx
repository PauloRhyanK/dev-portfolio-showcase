import { useRef, useState } from 'react';
import { Demo } from '../demos/agroflow/Demo';
import type { Produto } from '../lib/conteudo/produtos';
import './modo-demo.css';

const Seta = ({ para }: { para: 'antes' | 'depois' }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={para === 'antes' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** Modo demonstração: uma tela grande por vez; navega-se pelas miniaturas ou pelas setas. */
export function ModoDemo({ produto }: { produto: Produto }) {
  const [i, definir] = useState(0);
  const ampliada = useRef<HTMLDialogElement>(null);
  const telas = produto.telas;
  const tela = telas[i];
  const ir = (n: number) => definir(Math.min(Math.max(n, 0), telas.length - 1));
  const aoTeclar = (ev: React.KeyboardEvent) => {
    if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') { ev.preventDefault(); ir(i + 1); }
    if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') { ev.preventDefault(); ir(i - 1); }
  };

  return (
    <div className="modo-demo" data-tela={i + 1} data-total={telas.length}>
      <div className="demo-palco" role="tabpanel" id={`painel-${produto.id}`} aria-labelledby={`aba-${produto.id}-${tela.id}`}>
        <button type="button" className="demo-seta antes" disabled={i === 0} onClick={() => ir(i - 1)} aria-label="Tela anterior"><Seta para="antes" /></button>
        {tela.src ? (
          <button type="button" className="demo-tela" onClick={() => ampliada.current?.showModal()} aria-label={`Ampliar a tela ${tela.nome}`}>
            <img key={tela.src} src={tela.src} alt={`Tela do ${produto.nome}: ${tela.nome}. ${tela.descricao}`} width={tela.largura} height={tela.altura} />
          </button>
        ) : (
          <div className="demo-interativa"><Demo /></div>
        )}
        <button type="button" className="demo-seta depois" disabled={i === telas.length - 1} onClick={() => ir(i + 1)} aria-label="Próxima tela"><Seta para="depois" /></button>
        <p className="demo-legenda"><strong>{tela.nome}</strong>{tela.emDesenvolvimento && <span className="sis">em desenvolvimento</span>}<span className="sis aviso-demo">dados demonstrativos</span></p>
      </div>
      <div className="demo-miniaturas" role="tablist" aria-label={`Telas do ${produto.nome}`} onKeyDown={aoTeclar}>
        {telas.map((t, n) => (
          <button key={t.id} type="button" role="tab" id={`aba-${produto.id}-${t.id}`} aria-selected={n === i} aria-controls={`painel-${produto.id}`} aria-label={t.emDesenvolvimento ? `${t.nome}, em desenvolvimento` : t.nome} tabIndex={n === i ? 0 : -1} onClick={() => definir(n)}>
            {t.src ? <img src={t.src} alt="" loading="lazy" width={t.largura} height={t.altura} /> : <span className="mini-interativa" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg>Experimente</span>}
          </button>
        ))}
      </div>
      <dialog ref={ampliada} className="demo-ampliada" aria-label={`${produto.nome}: ${tela.nome}`} onClick={ev => { if (ev.target === ev.currentTarget) ampliada.current?.close(); }}>
        {tela.src && <img src={tela.src} alt={`Tela do ${produto.nome}: ${tela.nome}`} width={tela.largura} height={tela.altura} />}
        <p className="sis aviso-demo">dados demonstrativos</p>
        <form method="dialog"><button className="botao claro">Fechar</button></form>
      </dialog>
    </div>
  );
}
