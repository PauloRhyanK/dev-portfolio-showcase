import type { Resultado } from './regras';

export interface Contato { nome: string; contato: string }

/**
 * Registra o mapa no servidor. O registro de verdade é da fase 2. Até lá nada sai do navegador, e a função
 * diz a verdade: não registrou. A página então avisa que o envio depende da mensagem do WhatsApp.
 */
export async function registrar(_resultado: Resultado, _contato: Contato): Promise<boolean> {
  return false;
}
