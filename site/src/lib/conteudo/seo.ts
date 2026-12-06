import { PRODUTOS, type IdProduto } from './produtos';

export type IdPagina = 'home' | IdProduto | 'metodo' | 'mapa' | 'privacidade';
export interface Meta { titulo: string; descricao: string }

const SITE = 'https://www.kustertech.com';
const DESCRICAO_DA_CASA = 'Produtos digitais que organizam operações inteiras. Conheça o AgroFlow, o CRM OS e o Church Manager.';

const doProduto = (id: IdProduto): Meta => {
  const p = PRODUTOS[id];
  return { titulo: `${p.nome} — ${p.promessa} | KusterTech`, descricao: `${p.paraQuem} ${p.descricao}` };
};

/** Título e descrição de cada página, para busca e compartilhamento. */
export const META: Record<IdPagina, Meta> = {
  home: { titulo: 'KusterTech — O complexo, naturalmente simples', descricao: DESCRICAO_DA_CASA },
  agroflow: doProduto('agroflow'),
  'crm-os': doProduto('crm-os'),
  'church-manager': doProduto('church-manager'),
  metodo: { titulo: 'Método — KusterTech', descricao: 'Um ciclo de seis passos: ouvir, desenhar, construir, testar, entregar e melhorar. Você decide cada passo; nossa IA faz o trabalho pesado.' },
  mapa: { titulo: 'Mapa da operação — KusterTech', descricao: 'Em menos de um minuto, monte o retrato da sua operação e veja por onde começar.' },
  privacidade: { titulo: 'Privacidade — KusterTech', descricao: 'Quais dados o mapa da operação coleta, para que servem e o que fica salvo apenas no seu navegador.' },
};

const CASA = { '@type': 'Organization', name: 'KusterTech', url: SITE };

/** Dados estruturados (schema.org). Só o que é verdade: nome, descrição e categoria. */
export function dadosEstruturados(pagina: IdPagina): object {
  if (pagina in PRODUTOS) {
    const p = PRODUTOS[pagina as IdProduto];
    return { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: p.nome, description: META[pagina].descricao, applicationCategory: 'BusinessApplication', url: `${SITE}/${p.id}`, publisher: CASA };
  }
  if (pagina === 'home') return { '@context': 'https://schema.org', ...CASA, description: DESCRICAO_DA_CASA };
  return { '@context': 'https://schema.org', '@type': 'WebPage', name: META[pagina].titulo, description: META[pagina].descricao, url: `${SITE}/${pagina}`, isPartOf: { '@type': 'WebSite', name: 'KusterTech', url: SITE } };
}
