import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const consulta = (q: string) => typeof matchMedia === 'function' && matchMedia(q).matches;

/** A página já está na tela há mais de `ms`? Só faz sentido na primeira carga. */
function jaPintouFaz(ms: number): boolean {
  const pintura = performance.getEntriesByName('first-contentful-paint')[0];
  return Boolean(pintura) && performance.now() - pintura.startTime > ms;
}

/** Separa o texto em palavras dentro de máscaras, para subirem uma a uma. */
function separarPalavras(el: HTMLElement) {
  if (el.dataset.pronto) return;
  el.dataset.pronto = '1';
  const andarilho = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nos: Text[] = [];
  while (andarilho.nextNode()) nos.push(andarilho.currentNode as Text);
  for (const no of nos) {
    const pedaco = document.createDocumentFragment();
    for (const parte of (no.textContent ?? '').split(/(\s+)/)) {
      if (!parte) continue;
      if (/^\s+$/.test(parte)) { pedaco.append(' '); continue; }
      const fora = document.createElement('span');
      fora.className = 'pal';
      const dentro = document.createElement('span');
      dentro.className = 'pal-i';
      dentro.textContent = parte;
      fora.append(dentro);
      pedaco.append(fora);
    }
    no.replaceWith(pedaco);
  }
}

/**
 * Liga o vocabulário de movimento a um trecho da página. Com movimento reduzido não faz nada:
 * o conteúdo já está visível no HTML. `atraso` é o tempo da abertura; `primeiraCarga` diz que a página
 * acabou de ser carregada (e não trocada sem recarregar). Devolve a função que desfaz tudo.
 */
export function ligarMovimento(raiz: HTMLElement, atraso = 0, primeiraCarga = false): () => void {
  if (consulta('(prefers-reduced-motion: reduce)')) return () => {};
  let lenis: Lenis | undefined;
  let marcar: ((t: number) => void) | undefined;

  const contexto = gsap.context(() => {
    if (consulta('(hover: hover) and (pointer: fine)')) {
      lenis = new Lenis({ duration: 1.1 });
      lenis.on('scroll', ScrollTrigger.update);
      marcar = t => lenis!.raf(t * 1000);
      gsap.ticker.add(marcar);
    }

    // O que já está na primeira tela não é escondido para entrar: o navegador já pintou, e esconder de novo
    // faria a página piscar e atrasaria a maior pintura (LCP). Ali, só o título se move.
    const abaixoDaPrimeiraTela = (el: Element) => el.getBoundingClientRect().top >= innerHeight;

    // Títulos: as palavras sobem de dentro de uma máscara.
    raiz.querySelectorAll<HTMLElement>('[data-palavras]').forEach(el => {
      // Título que a pessoa já está lendo não some para entrar de novo: só anima se ainda não deu tempo de ler.
      if (primeiraCarga && atraso === 0 && !abaixoDaPrimeiraTela(el) && jaPintouFaz(350)) return;
      separarPalavras(el);
      gsap.from(el.querySelectorAll('.pal-i'), {
        yPercent: 112, duration: 1.05, ease: 'power4.out', stagger: 0.05,
        delay: el.dataset.primeiro !== undefined ? atraso : 0,
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });

    // Blocos: aparecem em lote, com leve subida.
    const blocos = [...raiz.querySelectorAll('[data-reveal]')].filter(abaixoDaPrimeiraTela);
    gsap.set(blocos, { opacity: 0, y: 28 });
    ScrollTrigger.batch(blocos, {
      start: 'top 92%', once: true,
      onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
    });

    // Objetos: abrem por recorte, de baixo para cima.
    [...raiz.querySelectorAll<HTMLElement>('[data-recorte]')].filter(abaixoDaPrimeiraTela).forEach((el, i) => {
      gsap.fromTo(el, { clipPath: 'inset(100% 0 0 0)' }, {
        clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power4.inOut', delay: i * 0.12,
        scrollTrigger: { trigger: el.parentElement ?? el, start: 'top 88%', once: true },
      });
    });

    // Colagem: cada peça anda numa velocidade.
    raiz.querySelectorAll<HTMLElement>('[data-paralaxe]').forEach(el => {
      const q = Number(el.dataset.paralaxe || 10);
      gsap.fromTo(el, { yPercent: q }, { yPercent: -q, ease: 'none', scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
    });

    // O fio: desenha-se com o scroll.
    raiz.querySelectorAll<SVGPathElement>('[data-fio]').forEach(caminho => {
      const ate = Number(caminho.dataset.fio || 1);
      gsap.fromTo(caminho, { strokeDashoffset: 1 }, { strokeDashoffset: 1 - ate, duration: 1.8, ease: 'power2.inOut', delay: atraso + 0.3 });
      gsap.to(caminho, { strokeDashoffset: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: caminho.closest('section') ?? caminho, start: 'top top', end: 'bottom 55%', scrub: 0.4 } });
    });
    raiz.querySelectorAll<SVGPathElement>('[data-fio-rolagem]').forEach(caminho => {
      const rodape = caminho.closest('footer');
      // No rodapé a página acaba antes de o trecho subir: o traço precisa completar quando o fim da página chega.
      gsap.fromTo(caminho, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: rodape ? { trigger: rodape, start: 'top 90%', end: 'bottom bottom', scrub: 0.4 } : { trigger: caminho.closest('section') ?? caminho, start: 'top 70%', end: 'bottom 80%', scrub: 0.4 } });
    });

    // Números: contam até o valor.
    raiz.querySelectorAll<HTMLElement>('[data-contar]').forEach(el => {
      const fim = Number(el.dataset.contar);
      const o = { v: 0 };
      const escrever = () => { el.textContent = Math.round(o.v).toLocaleString('pt-BR') + (el.dataset.sufixo ?? ''); };
      gsap.to(o, { v: fim, duration: 1.8, ease: 'power2.out', onUpdate: escrever, onStart: escrever, scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
    });
  }, raiz);

  return () => {
    contexto.revert();
    if (marcar) gsap.ticker.remove(marcar);
    lenis?.destroy();
  };
}
