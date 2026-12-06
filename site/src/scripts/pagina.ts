import { ligarMovimento } from '../componentes/movimento';
import { abrir } from './abertura';

let desligar: (() => void) | undefined;

// A cada página (a primeira e as seguintes, trocadas sem recarregar): liga o movimento. Antes de sair: desliga.
document.addEventListener('astro:page-load', () => {
  desligar?.();
  desligar = ligarMovimento(document.body, abrir());
});
document.addEventListener('astro:before-swap', () => {
  desligar?.();
  desligar = undefined;
});
