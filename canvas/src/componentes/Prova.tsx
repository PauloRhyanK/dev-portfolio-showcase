import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Demo as DemoAgroflow } from '../demos/agroflow/Demo';
import { PRODUTOS, type IdProduto } from '../lib/conteudo/produtos';

const INTERACOES: Partial<Record<IdProduto, ReactNode>> = {
  agroflow: <DemoAgroflow compacta />,
};

export function Prova({ id }: { id: IdProduto }) {
  const p = PRODUTOS[id];
  return (
    <article className="prova" style={{ ['--cor' as string]: p.cor }}>
      <div className="prova-texto">
        <span className="rotulo">{p.nome} · em operação em {p.cliente}</span>
        <h3 className="prova-promessa">{p.promessa}</h3>
        <p>{p.apoio}</p>
        <Link className="botao vazado" to={`/p/${p.id}`}>Conhecer o {p.nome}</Link>
      </div>
      <div className="prova-palco">{INTERACOES[id] ?? null}</div>
    </article>
  );
}
