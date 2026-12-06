import { useRef } from 'react';
import { Fio } from '../lib/fio/Fio';
import type { Marco } from '../lib/fio/trilha';
import { usarProgressoDe } from '../lib/fio/usarProgressoDe';

const TRILHA: Marco[] = [{ em: 0, forma: 'emaranhado' }, { em: 1, forma: 'linha' }];

/** O emaranhado que vira linha, na tese da home. Toca inteiro quando aparece na tela. */
export function FioDaTese() {
  const raiz = useRef<HTMLDivElement>(null);
  const progresso = usarProgressoDe(raiz);
  return <div ref={raiz} className="ponta-fio-caixa"><Fio className="ponta-fio" trilha={TRILHA} progresso={progresso} cor="currentColor" vertical={false} /></div>;
}
