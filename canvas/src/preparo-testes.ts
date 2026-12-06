import '@testing-library/jest-dom/vitest';

// O jsdom não implementa matchMedia; as bibliotecas de animação consultam no carregamento.
if (typeof window.matchMedia !== 'function') {
  window.matchMedia = (query: string) => ({
    matches: false, media: query, onchange: null,
    addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false,
  }) as MediaQueryList;
}
