import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Demo } from '../demos/agroflow/Demo';
import type { Produto } from '../lib/conteudo/produtos';
import './modo-demo.css';

const Seta = ({ para }: { para: 'antes' | 'depois' }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d={para === 'antes' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/**
 * Modo demonstração. Na página: uma galeria compacta, que cabe na tela. O botão "Abrir demonstração"
 * leva as mesmas telas para a tela cheia. Toda tela mostra o aviso de dados demonstrativos.
 */
export type ImagensDaDemo = Record<string, { src: string; srcset: string }>;

/** `imagens` traz as capturas já otimizadas, pela `id` da tela; sem ela, vale o `src` da própria tela. */
export function ModoDemo({ produto, imagens = {} }: { produto: Produto; imagens?: ImagensDaDemo }) {
  const [i, definir] = useState(0);
  const [aberta, definirAberta] = useState(false);
  const cheia = useRef<HTMLDialogElement>(null);
  const telas = produto.telas;
  const tela = telas[i];
  const ir = (n: number) => definir(Math.min(Math.max(n, 0), telas.length - 1));
  const aoTeclar = (ev: KeyboardEvent) => {
    if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') { ev.preventDefault(); ir(i + 1); }
    if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') { ev.preventDefault(); ir(i - 1); }
  };

  useEffect(() => {
    const d = cheia.current;
    if (!d) return;
    if (aberta && !d.open) d.showModal();
    if (!aberta && d.open) d.close();
  }, [aberta]);

  const palco = (onde: 'pagina' | 'cheia'): ReactNode => (
    <>
      <div className="demo-palco" role={onde === 'pagina' ? 'tabpanel' : undefined} id={onde === 'pagina' ? `painel-${produto.id}` : undefined} aria-labelledby={onde === 'pagina' ? `aba-${produto.id}-${tela.id}` : undefined}>
        <button type="button" className="demo-seta" disabled={i === 0} onClick={() => ir(i - 1)} aria-label="Tela anterior"><Seta para="antes" /></button>
        <div className="demo-quadro" style={tela.src && tela.largura && tela.altura ? { aspectRatio: `${tela.largura} / ${tela.altura}` } : undefined}>
          {tela.src
            ? <img key={tela.src} className="demo-tela" src={imagens[tela.id]?.src ?? tela.src} srcSet={imagens[tela.id]?.srcset} sizes={onde === 'cheia' ? '92vw' : '(max-width: 860px) 80vw, 62vw'} alt={`Tela do ${produto.nome}: ${tela.nome}. ${tela.descricao}`} width={tela.largura} height={tela.altura} />
            : <div className="demo-interativa"><Demo /></div>}
        </div>
        <button type="button" className="demo-seta" disabled={i === telas.length - 1} onClick={() => ir(i + 1)} aria-label="Próxima tela"><Seta para="depois" /></button>
      </div>
      <p className="demo-legenda"><strong>{tela.nome}</strong>{tela.emDesenvolvimento && <span className="sis em-dev">em desenvolvimento</span>}<span className="sis aviso-demo">dados demonstrativos</span></p>
    </>
  );

  return (
    <div className="modo-demo" data-tela={i + 1} data-total={telas.length}>
      {palco('pagina')}
      <div className="demo-miniaturas" role="tablist" aria-label={`Telas do ${produto.nome}`} onKeyDown={aoTeclar}>
        {telas.map((t, n) => (
          <button key={t.id} type="button" role="tab" id={`aba-${produto.id}-${t.id}`} aria-selected={n === i} aria-controls={`painel-${produto.id}`} aria-label={t.emDesenvolvimento ? `${t.nome}, em desenvolvimento` : t.nome} tabIndex={n === i ? 0 : -1} onClick={() => definir(n)}>
            {t.src ? <img src={imagens[t.id]?.src ?? t.src} srcSet={imagens[t.id]?.srcset} sizes="140px" alt="" loading="lazy" width={t.largura} height={t.altura} /> : <span className="mini-interativa" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg>Experimente</span>}
          </button>
        ))}
      </div>
      <button type="button" className="botao demo-abrir" onClick={() => definirAberta(true)}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        Abrir demonstração
      </button>
      <dialog ref={cheia} className="demo-cheia" data-lenis-prevent aria-label={`Demonstração do ${produto.nome}`} onClose={() => definirAberta(false)} onKeyDown={aoTeclar}>
        {aberta && (
          <div className="demo-cheia-dentro" style={{ ['--cor-texto' as string]: produto.corTexto }}>
            <header><strong>{produto.nome}</strong><span className="sis">{i + 1} / {telas.length}</span><button type="button" className="botao claro" onClick={() => definirAberta(false)}>Fechar</button></header>
            {palco('cheia')}
          </div>
        )}
      </dialog>
    </div>
  );
}
