import { useEffect, useRef, useState, type FormEvent } from 'react';
import { linkWhatsAppCom } from '../lib/conteudo/contato';
import { PRODUTOS } from '../lib/conteudo/produtos';
import { gravar, ler } from '../lib/mapa/guardar';
import { NoVisual } from '../lib/mapa/NoVisual';
import { NOS, ROTULO_TAMANHO, ROTULO_TIPO, type Tamanho, type Tipo } from '../lib/mapa/nos';
import { registrar } from '../lib/mapa/registrar';
import { avaliar, mensagemWhatsApp, type Respostas, type Resultado } from '../lib/mapa/regras';
import './mapa.css';

interface Estado { respostas: Partial<Respostas>; continuou: boolean; enviado: boolean; falhou: boolean; fixo: boolean; pronto: boolean }

const EXEMPLOS: Record<string, Omit<Estado, 'fixo' | 'pronto'>> = {
  passo1: { respostas: {}, continuou: false, enviado: false, falhou: false },
  passo2: { respostas: { tipo: 'agro', nos: ['pedidos-whatsapp', 'compra'] }, continuou: false, enviado: false, falhou: false },
  passo3: { respostas: { tipo: 'agro', nos: ['pedidos-whatsapp', 'compra'] }, continuou: true, enviado: false, falhou: false },
  'resultado-produto': { respostas: { tipo: 'agro', nos: ['pedidos-whatsapp', 'compra', 'estoque'], tamanho: '6a20' }, continuou: true, enviado: false, falhou: false },
  'resultado-porta': { respostas: { tipo: 'outra', outraDescricao: 'uma transportadora', nos: ['sistemas', 'papel'], tamanho: '21a50' }, continuou: true, enviado: false, falhou: false },
  'envio-falhou': { respostas: { tipo: 'agro', nos: ['pedidos-whatsapp', 'compra'], tamanho: '6a20' }, continuou: true, enviado: true, falhou: true },
};

/** O que o servidor desenha: o primeiro passo, vazio. O navegador troca pelo estado de verdade ao hidratar. */
const VAZIO: Estado = { respostas: {}, continuou: false, enviado: false, falhou: false, fixo: false, pronto: false };

function estadoDoNavegador(): Estado {
  const q = new URLSearchParams(location.search);
  const pedido = q.get('estado') ?? '';
  const exemplo = Object.hasOwn(EXEMPLOS, pedido) ? EXEMPLOS[pedido] : undefined;
  if (exemplo) return { ...exemplo, fixo: true, pronto: true };
  let respostas = ler();
  const tipo = q.get('tipo');
  if (tipo && Object.hasOwn(NOS, tipo) && tipo !== respostas.tipo) respostas = { tipo: tipo as Tipo, nos: [] };
  return { respostas, continuou: Boolean(respostas.tamanho), enviado: false, falhou: false, fixo: false, pronto: true };
}

const SITUACAO = { existe: 'Já existe', 'a-caminho': 'A caminho', 'sem-produto': 'Construímos com você' } as const;

/** Peças que já existem nos nossos produtos e entram prontas num projeto novo. */
const BASE_PRONTA = ['WhatsApp', 'Leitura de áudio e foto', 'Funil de vendas', 'Check-in', 'Cobrança', 'Painéis e TV'];

/** O mapa da operação: a frase em três passos, o desenho do nó, o resultado e o envio. */
export function MapaDaOperacao() {
  const [estado, definir] = useState(VAZIO);
  const [nome, definirNome] = useState('');
  const [contato, definirContato] = useState('');
  const [copiado, definirCopiado] = useState(false);
  const [enviando, definirEnviando] = useState(false);
  const versao = useRef(0); // muda a cada resposta alterada: um envio que termina depois disso não vale mais
  const { respostas, continuou, enviado, falhou } = estado;
  const nos = respostas.nos ?? [];

  // As respostas salvas, `?tipo` e `?estado` só existem no navegador: entram depois da hidratação.
  useEffect(() => { const inicial = estadoDoNavegador(); definir(inicial); if (inicial.fixo && inicial.enviado) definirNome('Ana'); }, []);
  useEffect(() => { if (estado.pronto && !estado.fixo) gravar(respostas); }, [respostas, estado.pronto, estado.fixo]);

  // ?tipo só preenche o passo 1 na chegada: sai da URL para que recarregar ou voltar não apague as respostas.
  useEffect(() => {
    const url = new URL(location.href);
    if (!url.searchParams.has('tipo')) return;
    url.searchParams.delete('tipo');
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
  }, []);

  const mudar = (r: Partial<Respostas>, extra: Partial<Estado> = {}) => { versao.current += 1; definir(e => ({ ...e, respostas: { ...e.respostas, ...r }, enviado: false, ...extra })); };
  const escolherTipo = (tipo: Tipo) => { versao.current += 1; definir(e => ({ ...e, respostas: tipo === e.respostas.tipo ? e.respostas : { tipo, nos: [] }, continuou: tipo === e.respostas.tipo && e.continuou, enviado: false })); };
  const alternarNo = (id: string) => mudar({ nos: nos.includes(id) ? nos.filter(n => n !== id) : [...nos, id].slice(0, 3) });

  let resultado: Resultado | null = null;
  if (respostas.tipo && respostas.tamanho && nos.length > 0 && continuou) {
    try { resultado = avaliar(respostas as Respostas); } catch { resultado = null; }
  }
  const produto = resultado && resultado.caminho !== 'porta' ? PRODUTOS[resultado.caminho] : null;
  const mensagem = resultado ? mensagemWhatsApp(resultado, nome) : '';

  const enviar = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!resultado || enviando) return;
    const daVez = versao.current;
    definirEnviando(true);
    const registrou = await registrar(resultado, { nome, contato }).catch(() => false);
    definirEnviando(false);
    if (daVez !== versao.current) return; // as respostas mudaram durante o envio
    definir(e => ({ ...e, enviado: true, falhou: !registrou }));
  };
  const copiar = async () => {
    try { await navigator.clipboard.writeText(mensagem); definirCopiado(true); } catch { definirCopiado(false); }
  };

  return (
    <div className="mapa-ilha" data-pronto={estado.pronto}>
        <div className="mapa-corpo">
          <form className="frase" onSubmit={ev => ev.preventDefault()}>
            <fieldset>
              <legend>Minha empresa é…</legend>
              <div className="opcoes">
                {(Object.keys(ROTULO_TIPO) as Tipo[]).map(t => (
                  <label key={t} className="opcao">
                    <input type="radio" name="tipo" checked={respostas.tipo === t} onChange={() => escolherTipo(t)} />
                    <span>{ROTULO_TIPO[t]}</span>
                  </label>
                ))}
              </div>
              {respostas.tipo === 'outra' && (
                <label className="campo">
                  <span>Que tipo de empresa? (opcional)</span>
                  <input type="text" maxLength={80} value={respostas.outraDescricao ?? ''} onChange={ev => mudar({ outraDescricao: ev.target.value })} />
                </label>
              )}
            </fieldset>

            {respostas.tipo && (
              <fieldset>
                <legend>O que mais trava é… <small>escolha até três</small></legend>
                <div className="opcoes coluna">
                  {NOS[respostas.tipo].map(n => (
                    <label key={n.id} className="opcao">
                      <input type="checkbox" checked={nos.includes(n.id)} disabled={!nos.includes(n.id) && nos.length >= 3} onChange={() => alternarNo(n.id)} />
                      <span>{n.rotulo}</span>
                    </label>
                  ))}
                </div>
                {!continuou && (
                  <button type="button" className="botao" disabled={nos.length === 0} onClick={() => definir(e => ({ ...e, continuou: true }))}>Continuar</button>
                )}
              </fieldset>
            )}

            {respostas.tipo && continuou && nos.length > 0 && (
              <fieldset>
                <legend>Na operação, somos… <small>pessoas</small></legend>
                <div className="opcoes">
                  {(Object.keys(ROTULO_TAMANHO) as Tamanho[]).map(t => (
                    <label key={t} className="opcao">
                      <input type="radio" name="tamanho" checked={respostas.tamanho === t} onChange={() => mudar({ tamanho: t })} />
                      <span>{ROTULO_TAMANHO[t]}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
          </form>

          <aside className="retrato" aria-label="Retrato da operação">
            <NoVisual quantidade={nos.length} resolvido={Boolean(resultado)} cor={produto ? produto.cor : '#2D6BE4'} />
          </aside>
        </div>

        <div aria-live="polite">
          {resultado && (
            <section className="resultado" style={{ ['--cor' as string]: produto ? produto.cor : 'var(--tinta)', ['--cor-texto' as string]: produto ? produto.corTexto : 'var(--tinta)' }}>
              <p className="sis">{produto ? 'por onde começar' : 'já temos uma base pronta'}</p>
              <h2>{produto ? produto.nome : 'Dá para construir.'}</h2>
              <p className="frase-pronta gente">{resultado.frase}</p>
              <ul className="linhas">
                {resultado.linhas.map(l => (
                  <li key={l.id} data-situacao={l.situacao}>
                    <span className="linha-problema">{l.rotulo}</span>
                    <span className="linha-seta" aria-hidden="true">→</span>
                    <strong>{SITUACAO[l.situacao]}{l.funcao ? `: ${l.funcao}` : ''}</strong>
                  </li>
                ))}
              </ul>
              {produto ? (
                <p>{produto.paraQuem} <a href={`/${produto.id}#demonstracao`}>Ver o {produto.nome} por dentro</a></p>
              ) : (
                <div className="porta">
                  <p><strong>Você não começa do zero.</strong> Estas peças já existem nos nossos produtos e entram prontas no seu:</p>
                  <ul className="base-pronta" aria-label="Peças prontas">{BASE_PRONTA.map(b => <li key={b}>{b}</li>)}</ul>
                  <p>O próximo passo é uma conversa de 30 minutos.</p>
                </div>
              )}

              <form className="envio" onSubmit={enviar}>
                <label className="campo"><span>Seu nome</span><input type="text" autoComplete="name" value={nome} onChange={ev => definirNome(ev.target.value)} /></label>
                <label className="campo"><span>WhatsApp ou e-mail</span><input type="text" required value={contato} onChange={ev => definirContato(ev.target.value)} /></label>
                <p className="consentimento">Ao enviar, você concorda com o uso desses dados para responder ao seu contato. <a href="/privacidade">Privacidade</a></p>
                <button type="submit" className="botao" disabled={enviando}>Enviar meu mapa</button>
              </form>

              {enviado && (
                <div className="enviado">
                  {falhou && <p role="alert">Não conseguimos registrar o seu mapa. O envio agora depende da mensagem abaixo.</p>}
                  <p className="sis">mensagem pronta</p>
                  <p data-testid="mensagem" className="mensagem">{mensagem}</p>
                  <div className="acoes">
                    <a className="botao" href={linkWhatsAppCom(mensagem)} target="_blank" rel="noreferrer">Abrir no WhatsApp</a>
                    <button type="button" className="botao vazado" onClick={copiar}>{copiado ? 'Copiado' : 'Copiar'}</button>
                  </div>
                </div>
              )}
            </section>
          )}
        </div>
    </div>
  );
}
