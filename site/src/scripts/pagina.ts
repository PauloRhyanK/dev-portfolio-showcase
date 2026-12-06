import { ligarMovimento } from '../componentes/movimento';
import { abrir } from './abertura';

let desligar: (() => void) | undefined;

function ligar(primeiraCarga = false) {
  desligar?.();
  desligar = ligarMovimento(document.body, abrir(), primeiraCarga);
}

/**
 * Liga o movimento na página atual e nas seguintes (trocadas sem recarregar); antes de sair de cada uma, desliga.
 * É chamada depois que a página já carregou: o movimento não disputa a rede com o que aparece primeiro.
 */
export function iniciar() {
  ligar(true);
  document.addEventListener('astro:page-load', () => ligar());
  document.addEventListener('astro:before-swap', () => { desligar?.(); desligar = undefined; });
}
