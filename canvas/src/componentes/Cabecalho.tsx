import { Link } from 'react-router-dom';
import { PRODUTOS } from '../lib/conteudo/produtos';

export function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="miolo cabecalho-linha">
        <Link to="/p/home" className="marca">KusterTech</Link>
        <nav aria-label="Principal" className="cabecalho-nav">
          {Object.values(PRODUTOS).map(p => <Link key={p.id} to={`/p/${p.id}`}>{p.nome}</Link>)}
          <Link to="/p/metodo">Método</Link>
        </nav>
        <Link to="/p/mapa" className="botao">Mapa da operação</Link>
      </div>
    </header>
  );
}
