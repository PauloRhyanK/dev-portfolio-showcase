import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PAGINAS } from '@site/lib/conteudo/site';
import { BASE_DO_SITE, ESCALA, type DefPrancha } from './pranchas';

const APARELHO = { 1440: 'computador', 390: 'celular' } as const;

export function Prancha({ def, children }: { def: DefPrancha; children?: ReactNode }) {
  const aparelho = APARELHO[def.largura];
  // Cada prancha é uma página inteira: só carrega quando chega perto da tela, e continua carregada depois.
  const moldura = useRef<HTMLDivElement>(null);
  const [perto, definirPerto] = useState(typeof IntersectionObserver !== 'function');
  useEffect(() => {
    if (perto || !moldura.current) return;
    const observador = new IntersectionObserver(entradas => { if (entradas.some(e => e.isIntersecting)) definirPerto(true); }, { rootMargin: '300px' });
    observador.observe(moldura.current);
    return () => observador.disconnect();
  }, [perto]);
  const pagina = def.grupo === 'Páginas' && def.largura === 1440 ? PAGINAS.find(p => `${BASE_DO_SITE}${p.rota}` === def.src) : undefined;
  return (
    <figure className="prancha" style={{ left: def.x, top: def.y, width: def.largura * ESCALA }}>
      <figcaption>
        <span>{def.titulo} <small>{def.src ? def.largura : ''}</small></span>
        {def.src && (
          // O toque no link não pode chegar ao quadro: ele o trataria como começo de um arrasto e engoliria o clique.
          <a href={def.src} target="_blank" rel="noreferrer" aria-label={`Abrir ${def.titulo} (${aparelho})`}
            onPointerDown={ev => ev.stopPropagation()} onTouchStart={ev => ev.stopPropagation()} onMouseDown={ev => ev.stopPropagation()}>Abrir</a>
        )}
      </figcaption>
      <div className="prancha-moldura" ref={moldura} data-carregada={perto} style={{ width: def.largura * ESCALA, height: def.altura * ESCALA }}>
        {def.src && !perto ? null : def.src ? (
          <iframe src={def.src} title={`${def.titulo} (${aparelho})`} tabIndex={-1} style={{ width: def.largura, height: def.altura, transform: `scale(${ESCALA})` }} />
        ) : (
          <div className="prancha-desenho" style={{ width: def.largura, height: def.altura, transform: `scale(${ESCALA})` }}>{children}</div>
        )}
      </div>
      {pagina && (
        <ol className="prancha-secoes">
          {pagina.secoes.map(s => (<li key={s.id}><strong>{s.titulo}</strong><span>{s.intencao}</span></li>))}
        </ol>
      )}
    </figure>
  );
}
