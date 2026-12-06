/** Duração da abertura, em segundos, até a cortina começar a subir. */
const DURACAO = 1.5;

/**
 * Mostra a abertura com o nome da marca, uma vez por sessão, só nas páginas que a pedem.
 * É criada por script: sem JavaScript, ou com movimento reduzido, a página aparece direto.
 * Devolve o atraso, em segundos, que as animações de entrada devem esperar.
 */
export function abrir(): number {
  const parametros = new URLSearchParams(location.search);
  if (!document.body.hasAttribute('data-abertura')) return 0;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return 0;
  if (parametros.has('sem-abertura') || parametros.has('progresso')) return 0;
  try {
    if (sessionStorage.getItem('kt.abertura') === '1') return 0;
    sessionStorage.setItem('kt.abertura', '1');
  } catch { /* sem armazenamento: a abertura só repete */ }

  const cortina = document.createElement('div');
  cortina.className = 'abertura-cortina';
  cortina.setAttribute('aria-hidden', 'true');
  cortina.innerHTML = '<p class="abertura-nome"><span>Kuster<b>Tech</b></span></p>';
  document.body.append(cortina);
  setTimeout(() => cortina.remove(), DURACAO * 1000 + 750);
  return DURACAO - 0.35;
}
