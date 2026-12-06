import { LINK_AGENDA, LINK_WHATSAPP, linkWhatsAppCom } from '../lib/conteudo/contato';
import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Cabecalho } from '../componentes/Cabecalho';
import { PRODUTOS } from '../lib/conteudo/produtos';
import { Fio } from '../lib/fio/Fio';
import type { Marco } from '../lib/fio/trilha';
import { gravar, ler } from '../lib/mapa/guardar';
import { NOS, ROTULO_TAMANHO, ROTULO_TIPO, type Tamanho, type Tipo } from '../lib/mapa/nos';
import { avaliar, mensagemWhatsApp, type Respostas, type Resultado } from '../lib/mapa/regras';
import './mapa.css';

interface Estado { respostas: Partial<Respostas>; continuou: boolean; enviado: boolean; falhou: boolean; fixo: boolean }

const EXEMPLOS: Record<string, Omit<Estado, 'fixo'>> = {
  passo1: { respostas: {}, continuou: false, enviado: false, falhou: false },
  passo2: { respostas: { tipo: 'agro', nos: ['pedidos-whatsapp', 'compra'] }, continuou: false, enviado: false, falhou: false },
  passo3: { respostas: { tipo: 'agro', nos: ['pedidos-whatsapp', 'compra'] }, continuou: true, enviado: false, falhou: false },
  'resultado-produto': { respostas: { tipo: 'agro', nos: ['pedidos-whatsapp', 'compra', 'estoque'], tamanho: '6a20' }, continuou: true, enviado: false, falhou: false },
  'resultado-porta': { respostas: { tipo: 'outra', outraDescricao: 'uma transportadora', nos: ['sistemas', 'papel'], tamanho: '21a50' }, continuou: true, enviado: false, falhou: false },
  'envio-falhou': { respostas: { tipo: 'agro', nos: ['pedidos-whatsapp', 'compra'], tamanho: '6a20' }, continuou: true, enviado: true, falhou: true },
};

function estadoInicial(): Estado {
  const q = new URLSearchParams(location.search);
  const exemplo = EXEMPLOS[q.get('estado') ?? ''];
  if (exemplo) return { ...exemplo, fixo: true };
  let respostas = ler();
  const tipo = q.get('tipo');
  if (tipo && tipo in NOS && tipo !== respostas.tipo) respostas = { tipo: tipo as Tipo, nos: [] };
  return { respostas, continuou: Boolean(respostas.tamanho), enviado: false, falhou: q.get('envio') === 'falha', fixo: false };
}

const SITUACAO = { existe: 'Já existe', 'a-caminho': 'A caminho', 'sem-produto': 'Ainda não existe' } as const;

export function Mapa() {
  const [estado, definir] = useState(estadoInicial);
  const [nome, definirNome] = useState(estado.fixo && estado.enviado ? 'Ana' : '');
  const [contato, definirContato] = useState('');
  const [copiado, definirCopiado] = useState(false);
  const { respostas, continuou, enviado, falhou } = estado;
  const nos = respostas.nos ?? [];

  useEffect(() => { if (!estado.fixo) gravar(respostas); }, [respostas, estado.fixo]);

  // ?tipo só preenche o passo 1 na chegada: sai da URL para que recarregar ou voltar não apague as respostas.
  useEffect(() => {
    const url = new URL(location.href);
    if (!url.searchParams.has('tipo')) return;
    url.searchParams.delete('tipo');
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
  }, []);

  const mudar = (r: Partial<Respostas>, extra: Partial<Estado> = {}) => definir(e => ({ ...e, respostas: { ...e.respostas, ...r }, enviado: false, ...extra }));
  const escolherTipo = (tipo: Tipo) => definir(e => ({ ...e, respostas: tipo === e.respostas.tipo ? e.respostas : { tipo, nos: [] }, continuou: tipo === e.respostas.tipo && e.continuou, enviado: false }));
  const alternarNo = (id: string) => mudar({ nos: nos.includes(id) ? nos.filter(n => n !== id) : [...nos, id].slice(0, 3) });

  let resultado: Resultado | null = null;
  if (respostas.tipo && respostas.tamanho && nos.length > 0 && continuou) {
    try { resultado = avaliar(respostas as Respostas); } catch { resultado = null; }
  }
  const produto = resultado && resultado.caminho !== 'porta' ? PRODUTOS[resultado.caminho] : null;
  const trilha: Marco[] = [{ em: 0, forma: 'emaranhado' }, { em: 1, forma: produto ? produto.forma : 'colunas' }];
  const progresso = resultado ? 1 : Math.min(nos.length * 0.15, 0.45);
  const mensagem = resultado ? mensagemWhatsApp(resultado, nome) : '';

  const enviar = (ev: FormEvent) => { ev.preventDefault(); definir(e => ({ ...e, enviado: true })); };
  const copiar = async () => {
    try { await navigator.clipboard.writeText(mensagem); definirCopiado(true); } catch { definirCopiado(false); }
  };

  return (
    <>
      <Cabecalho />
      <main className="mapa miolo">
        <div className="mapa-topo">
          <span className="rotulo">Menos de um minuto · três lacunas</span>
          <h1>Mapa da operação</h1>
          <p className="apoio">Complete a frase. No fim, você recebe o retrato da sua operação e por onde começar.</p>
          <p className="atalhos-contato">
            Prefere ir direto? <a href={LINK_WHATSAPP} target="_blank" rel="noreferrer">Falar pelo WhatsApp</a> ou <a href={LINK_AGENDA} target="_blank" rel="noreferrer">Marcar uma conversa</a>.
          </p>
        </div>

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
            <Fio className="fio-mapa" trilha={trilha} progresso={progresso} cor={produto ? produto.cor : '#0F2420'} vertical={false} />
            {nos.length > 0 && respostas.tipo && (
              <ul className="legenda">{nos.map(id => <li key={id}>{NOS[respostas.tipo!].find(n => n.id === id)?.rotulo}</li>)}</ul>
            )}
          </aside>
        </div>

        <div aria-live="polite">
          {resultado && (
            <section className="resultado" style={{ ['--cor' as string]: produto ? produto.cor : 'var(--tinta)', ['--cor-texto' as string]: produto ? produto.corTexto : 'var(--tinta)' }}>
              <span className="rotulo">{produto ? 'Por onde começar' : 'Porta seletiva'}</span>
              <h2>{produto ? produto.nome : 'Algo novo'}</h2>
              <p className="frase-pronta">{resultado.frase}</p>
              <ul className="linhas">
                {resultado.linhas.map(l => (
                  <li key={l.id} data-situacao={l.situacao}>
                    <span>{l.rotulo}</span>
                    <strong>{SITUACAO[l.situacao]}{l.funcao ? `: ${l.funcao}` : ''}</strong>
                  </li>
                ))}
              </ul>
              {produto ? (
                <p>O {produto.nome} já roda a operação de {produto.cliente}. Ele está abrindo para novos clientes, com implantação acompanhada. <Link to={`/p/${produto.id}`}>Conhecer o {produto.nome}</Link></p>
              ) : (
                <div className="porta">
                  <p><strong>Isso ainda não é um produto pronto.</strong></p>
                  <p>O próximo passo é uma conversa de 30 minutos para entender o problema.</p>
                  <p>Nem todo projeto é aceito: só entram problemas que podem virar produto.</p>
                </div>
              )}

              <form className="envio" onSubmit={enviar}>
                <label className="campo"><span>Seu nome</span><input type="text" autoComplete="name" value={nome} onChange={ev => definirNome(ev.target.value)} /></label>
                <label className="campo"><span>WhatsApp ou e-mail</span><input type="text" required value={contato} onChange={ev => definirContato(ev.target.value)} /></label>
                <p className="consentimento">Ao enviar, você concorda com o uso desses dados para responder ao seu contato. <Link to="/p/privacidade">Privacidade</Link></p>
                <button type="submit" className="botao">Enviar meu mapa</button>
              </form>

              {enviado && (
                <div className="enviado">
                  {falhou && <p role="alert">Não conseguimos registrar o seu mapa. O envio agora depende da mensagem abaixo.</p>}
                  <span className="rotulo">Mensagem pronta</span>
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
      </main>
    </>
  );
}
