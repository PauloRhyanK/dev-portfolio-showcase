import { NOS, ROTULO_TAMANHO, type Tamanho, type Tipo } from './nos';
import type { Respostas } from './regras';

const CHAVE = 'kt.mapa.v1';

/** Lê o mapa salvo no navegador. Qualquer problema devolve um mapa vazio. */
export function ler(): Partial<Respostas> {
  try {
    const bruto = JSON.parse(localStorage.getItem(CHAVE) ?? 'null');
    if (!bruto || typeof bruto !== 'object' || !Object.hasOwn(NOS, bruto.tipo)) return {};
    const tipo = bruto.tipo as Tipo;
    const saida: Partial<Respostas> = { tipo };
    if (Array.isArray(bruto.nos)) {
      const validos = new Set(NOS[tipo].map(n => n.id));
      saida.nos = [...new Set(bruto.nos as unknown[])].filter((n): n is string => typeof n === 'string' && validos.has(n)).slice(0, 3);
    }
    if (typeof bruto.tamanho === 'string' && Object.hasOwn(ROTULO_TAMANHO, bruto.tamanho)) saida.tamanho = bruto.tamanho as Tamanho;
    if (typeof bruto.outraDescricao === 'string') saida.outraDescricao = bruto.outraDescricao.slice(0, 80);
    return saida;
  } catch {
    return {};
  }
}

export function gravar(r: Partial<Respostas>): void {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(r));
  } catch {
    // Armazenamento bloqueado: o mapa funciona sem retomar.
  }
}
