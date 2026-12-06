/** Contato comercial. Até o Paulo definir outro, é o WhatsApp publicado no site atual (pendência da spec, seção 12). */
const NUMERO = '5527997289536';

export const LINK_WHATSAPP = `https://wa.me/${NUMERO}`;
/** Ainda não há ferramenta de agenda: o pedido de conversa abre o WhatsApp com a mensagem escrita. */
export const LINK_AGENDA = `https://wa.me/${NUMERO}?text=${encodeURIComponent('Olá. Quero marcar uma conversa sobre a minha operação.')}`;
export const linkWhatsAppCom = (texto: string) => `https://wa.me/${NUMERO}?text=${encodeURIComponent(texto)}`;
