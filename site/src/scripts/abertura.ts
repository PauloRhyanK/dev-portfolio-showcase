/** Duração da abertura, em segundos, até a cortina começar a subir. */
const DURACAO = 1.5;

/**
 * A abertura com o nome da marca aparece uma vez por sessão, só nas páginas que a pedem.
 * Quem a cria é um script pequeno no começo do <body> (em Base.astro), antes da primeira pintura,
 * para a página não aparecer e sumir. Sem JavaScript, ou com movimento reduzido, não há abertura.
 * Aqui só se marca a hora de tirá-la. Devolve o atraso, em segundos, que as animações de entrada devem esperar.
 */
export function abrir(): number {
  const cortina = document.querySelector<HTMLElement>('.abertura-cortina:not([data-saindo])');
  if (!cortina) return 0;
  cortina.dataset.saindo = '';
  setTimeout(() => cortina.remove(), DURACAO * 1000 + 750);
  return DURACAO - 0.35;
}
