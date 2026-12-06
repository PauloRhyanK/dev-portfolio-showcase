import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Demo as DemoAgroflow } from '../demos/agroflow/Demo';
import { ROTEIROS } from '../demos/roteiros';
import { PRODUTOS, type IdProduto } from '../lib/conteudo/produtos';

function PrimeiroPasso({ id }: { id: 'crm-os' | 'church-manager' }) {
  const passo = ROTEIROS[id][0];
  return (
    <div className="primeiro-passo">
      <span className="exemplo">primeiro passo da demonstração</span>
      <h3>{passo.titulo}</h3>
      <p>{passo.descricao}</p>
    </div>
  );
}

const INTERACOES: Record<IdProduto, ReactNode> = {
  agroflow: <DemoAgroflow compacta />,
  'crm-os': <PrimeiroPasso id="crm-os" />,
  'church-manager': <PrimeiroPasso id="church-manager" />,
};

export function Prova({ id }: { id: IdProduto }) {
  const p = PRODUTOS[id];
  return (
    <article className="prova" style={{ ['--cor' as string]: p.cor, ['--cor-texto' as string]: p.corTexto }}>
      <div className="prova-texto">
        <span className="rotulo">{p.nome} · em operação em {p.cliente}</span>
        <h3 className="prova-promessa">{p.promessa}</h3>
        <p>{p.apoio}</p>
        <Link className="botao vazado" to={`/p/${p.id}`}>Conhecer o {p.nome}</Link>
      </div>
      <div className="prova-palco">{INTERACOES[id]}</div>
    </article>
  );
}
