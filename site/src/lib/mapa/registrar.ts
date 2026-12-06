import type { Resultado } from './regras';

export interface Contato { nome: string; contato: string }

/**
 * Registra o mapa no servidor. O registro de verdade é da fase 2: por enquanto nada sai do navegador
 * e a função só diz se deu certo. `?envio=falha` simula a falha, para a página poder ser conferida.
 */
export async function registrar(_resultado: Resultado, _contato: Contato): Promise<boolean> {
  return !new URLSearchParams(location.search).has('envio', 'falha');
}
