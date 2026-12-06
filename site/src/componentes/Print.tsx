import type { Tela } from '../lib/conteudo/produtos';

/** Uma tela real do produto, numa moldura, com legenda. */
export function Print({ tela, produto, className = '', paralaxe, prioridade = false }: { tela: Tela; produto: string; className?: string; paralaxe?: number; prioridade?: boolean }) {
  return (
    <figure className={`print ${className}`} data-paralaxe={paralaxe}>
      <div className="print-moldura" data-recorte>
        <img src={tela.src} alt={`Tela do ${produto}: ${tela.nome}. ${tela.descricao}`} width={tela.largura} height={tela.altura} loading={prioridade ? 'eager' : 'lazy'} decoding="async" />
      </div>
      <figcaption className="sis">{produto} · {tela.nome} <span className="aviso-demo">dados demonstrativos</span></figcaption>
    </figure>
  );
}
