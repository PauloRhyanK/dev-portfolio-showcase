// Captura as telas do front do CRM (CAISv2/front, porta 4177) como uma caixa de demonstração:
// outro ramo de negócio, outros nomes, outras equipes, outros valores e outra data. As cores são as do produto.
// Nada do que aparece deve lembrar a operação de um cliente. Uso: node crm-os.mjs <pasta de destino> [tela]
import { chromium } from '@playwright/test';
const destino = process.argv[2];
const so = process.argv[3];
const T = '01a1a1ec-9980-';
const telas = [
  ['hoje', `/t/${T}7386-8390-0be0589e3742?v=${T}7549-ba70-b8e3a5da0a8f&cenario=hoje_certo`],
  ['funil', `/t/${T}72ec-af85-4fedd8eff855?v=${T}77b6-b064-ba61a68d2856&cenario=funil-quadro_certo`],
  ['lista', `/t/${T}72ec-af85-4fedd8eff855?v=${T}787a-b1a0-4ed37913ec04&cenario=funil-listas_certo`],
  ['ficha', `/t/${T}71c2-9b6c-5dea36c8c3ed?v=${T}73df-9a3e-f1598caf287a&f=${T}7000-8000-0000000f0101&cenario=pessoas_certo`],
  ['conversao', `/t/${T}78e4-a0ed-9f7831d0e95c?cenario=analises_certo`],
  ['tv', `/t/${T}78a2-af02-d3336a1877a8?v=${T}7aa5-8bb1-579679ac8b58&cenario=tv_na_sala`],
];

/** Os números da TV da sala de vendas, pela ordem dos textos na tela: uma campanha que vai bem. */
const TV = {
  15: 'dia 14 de 20 úteis · três equipes · só o contrato pago conta', 16: 'qui, 19/mar · 12:00',
  17: 'R$ 874 mil', 19: '79%', 20: 'esperado até hoje · R$ 770 mil · 70%', 21: 'faltam R$ 226 mil · 6 dias úteis',
  23: 'R$ 58 mil', 24: '4 contratos pagos', 26: '63', 29: 'R$ 1,2 mi', 30: 'acima da meta', 32: 'R$ 38 mil',
  38: 'R$ 342 mil', 42: 'R$ 298 mil', 46: 'R$ 234 mil',
  51: 'R$ 214 mil', 55: 'R$ 188 mil', 59: 'R$ 171 mil', 63: 'R$ 156 mil', 67: 'R$ 145 mil',
  74: 'R$ 226 mil', 75: '214 mil + 12', 79: 'R$ 189 mil', 80: '171 mil + 18', 84: 'R$ 188 mil', 85: '188 mil + 0',
  89: 'R$ 163 mil', 90: '156 mil + 7', 94: 'R$ 151 mil', 95: '145 mil + 6',
};

/** Roda dentro da página: troca texto e valores. */
function disfarcar(ehTv) {
  // 1. Marca: o primeiro logotipo vira o nome do produto, os demais saem.
  let primeiro = true;
  for (const img of document.querySelectorAll('img')) if (/cais/i.test(img.alt + img.src)) {
    if (!primeiro) { img.remove(); continue; }
    primeiro = false;
    const nome = document.createElement('span');
    nome.textContent = 'CRM OS';
    nome.style.cssText = 'font: 600 26px/1 "General Sans", system-ui, sans-serif; letter-spacing: -0.02em; color: inherit; display: block; padding: 18px 8px;';
    img.replaceWith(nome);
  }

  // 2. Texto: clientes viram empresas de demonstração, vendedores e equipes ganham nomes de demonstração,
  //    e o vocabulário do ramo original some.
  const CLIENTES = ['Padaria Estrela', 'Oficina do Vale', 'Clínica Horizonte', 'Mercado Bela Vista', 'Estúdio Prisma', 'Escola Nova Era', 'Hotel Mirante', 'Academia Pulso', 'Farmácia Viva', 'Pet Shop Amigo', 'Livraria Capítulo', 'Café Torra', 'Ótica Clara', 'Gráfica Ponto', 'Floricultura Jardim', 'Restaurante Sabor', 'Auto Peças Rota', 'Móveis Lar', 'Papelaria Traço', 'Construtora Base', 'Transportes Via', 'Lavanderia Onda', 'Doceria Mel', 'Bicicletaria Aro'];
  const PESSOAS = ['Ana Paula Mendes', 'Beatriz Caldas', 'Carlos Henrique Lima', 'Cláudia Bittencourt', 'Eduardo Tavares', 'Família Nascimento', 'Família Rocha', 'Fernanda Ribeiro', 'Gabriela Prado', 'Helena Sarmento', 'Henrique Moraes', 'João Pedro Salles', 'Luciana Prado', 'Luísa Ferraz', 'Marcelo Freitas', 'Mariana Duarte', 'Otávio Brandão', 'Patrícia Nogueira', 'Renata Vilas Boas', 'Ricardo Pinho', 'Roberto e Ana', 'Sérgio Albuquerque', 'Roberto', 'Patrícia'];
  const TROCAS = [
    [/cais investimentos/gi, 'CRM OS'], [/\bN[ºo] CAIS\b/g, 'Nº'], [/\bCAIS\b/g, 'CRM OS'],
    [/Vendedor de ensaio/g, 'Ana Demo'], [/Lucas Campos/g, 'Bruno Demo'],
    [/\bLucas\b/g, 'Bruno Demo'], [/\bWallan\b/g, 'Carla Demo'], [/\bThiago\b/g, 'Diego Demo'], [/\bGustavo\b/g, 'Elisa Demo'], [/\bRafael\b/g, 'Fábio Demo'],
    [/\bRenata\b/g, 'Loja Aurora'], [/\bCláudia\b/g, 'Casa Verde'], [/\bMarcos\b/g, 'Rede Sol'], [/\bDarliene\b/g, 'cliente antigo'],
    [/Casa toda/g, 'Equipe Azul'], [/\bAssessores\b/g, 'Equipe Laranja'], ...(ehTv ? [[/\bCons[óo]rcio\b/g, 'Equipe Verde']] : []),
    [/Cons[óo]rcio, Investimento\S*/g, 'Equipe Verde'], [/CONS[ÓO]RCIO/g, 'PLANOS'], [/\bCons[óo]rcios?\b/g, 'Planos'],
    [/\bInvestimentos?\b/g, 'Serviços'], [/\bSeguros?\b/g, 'Suporte'],
    [/\bcotas pagas\b/g, 'contratos pagos'], [/só a cota paga conta/g, 'só o contrato pago conta'], [/\bcotas\b/g, 'contratos'], [/\bcota\b/g, 'contrato'], [/\bCotas\b/g, 'Contratos'], [/\bCota\b/g, 'Contrato'],
    [/Opções com parcela \d+/g, 'Enviar as opções de plano'], [/opções com parcela \d+/g, 'opções de plano'], [/\bparcela \d+/g, 'plano anual'],
    [/Enviar simulação Rodobens [\d.]+ ?·?/g, 'Enviar proposta ·'], [/\bsimulaç(ão|ões)\b/g, 'proposta'], [/\bRodobens\b/g, 'fornecedor'],
    [/\bConta BTG\b/g, 'Conta'], [/\bBTG\b/g, 'banco'], [/\bAssembleias?\b/g, 'Renovações'], [/\badministradora\b/gi, 'fornecedor'],
    [/\bApartamento\b/g, 'Plano Pro'], [/\bCaminhão\b/g, 'Plano Frota'], [/\bTerreno\b/g, 'Plano Base'], [/\bFrota\b/g, 'Plano Rede'], [/\bReforma\b/g, 'Plano Extra'], [/\bGalpão\b/g, 'Plano Max'],
    [/\bnovembro\b/g, 'março'], [/\bNovembro\b/g, 'Março'], [/NOVEMBRO/g, 'MARÇO'], [/\/nov\b/g, '/mar'], [/\/out\b/g, '/fev'], [/· nov\b/g, '· mar'], [/\bDE NOVEMBRO\b/g, 'DE MARÇO'],
    [/\(?\d{2}\)?\s?9\d{4}-?\d{4}/g, '(00) 90000-0000'], [/[\w.]+@[\w.]+\.[a-z]{2,}(\.[a-z]{2})?/g, 'contato@demo.exemplo'], [/\d{3}\.\d{3}\.\d{3}-\d{2}/g, '000.000.000-00'],
    ...PESSOAS.map((nome, i) => [new RegExp(nome.replace(/ /g, '\\s'), 'g'), CLIENTES[i % CLIENTES.length]]),
  ];
  // 3. Valores: tudo em outra ordem de grandeza (× 0,037), para não parecer os números de ninguém.
  const reescalar = (texto) => texto.replace(/R\$\s?(\d+(?:[.,]\d+)?)\s?(mil|mi)?/g, (_, numero, unidade) => {
    const base = parseFloat(numero.replace('.', '').replace(',', '.')) * (unidade === 'mi' ? 1e6 : unidade === 'mil' ? 1e3 : 1);
    const v = base * 0.037;
    if (v === 0) return 'R$ 0';
    if (v >= 1e6) return `R$ ${(v / 1e6).toFixed(1).replace('.', ',')} mi`;
    if (v >= 1e3) return `R$ ${Math.round(v / 1e3)} mil`;
    return `R$ ${Math.round(v / 10) * 10}`;
  });
  // Valores sem "R$" (como "480 mil + 0") entram na mesma escala.
  const reescalarSoltos = (texto) => texto.replace(/(^|[^$\d,. ])\s?(\d{2,3}) mil\b/g, (tudo, antes, n) => `${antes} ${Math.max(1, Math.round(Number(n) * 0.037))} mil`);
  const aplicar = (t) => { for (const [de, para] of TROCAS) t = t.replace(de, para); return reescalarSoltos(reescalar(t)); };
  const anda = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nos = []; while (anda.nextNode()) nos.push(anda.currentNode);
  for (const n of nos) { const t = aplicar(n.textContent); if (t !== n.textContent) n.textContent = t; }
  // Iniciais dos avatares: as dos nomes originais saem, para não denunciar ninguém.
  const INICIAIS = { LU: 'BD', LC: 'BD', VE: 'AD', WA: 'CD', TH: 'DD', GU: 'ED', RA: 'FD', CT: 'EA', CO: 'EV', AS: 'EL', BC: 'BD' };
  for (const n of nos) { const t = n.textContent.trim(); if (INICIAIS[t]) n.textContent = n.textContent.replace(t, INICIAIS[t]); }
  // Iniciais dos demais avatares acompanham os nomes novos.
  for (const n of nos) if (/^[A-ZÀ-Ú]{2}$/.test(n.textContent.trim()) && n.parentElement && n.parentElement.children.length === 0) {
    const vizinho = n.parentElement.parentElement?.innerText.replace(n.textContent, '').trim().split('\n')[0] ?? '';
    const palavras = vizinho.split(/\s+/).filter(p => /^[A-ZÀ-Ú]/.test(p));
    if (palavras.length >= 2) n.textContent = (palavras[0][0] + palavras[1][0]).toUpperCase();
  }

  // 4. Na TV, a campanha vai bem: meta quase batida, todos os vendedores produzindo.
  if (ehTv) {
    const textos = [];
    const andaTv = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (andaTv.nextNode()) if (andaTv.currentNode.textContent.trim()) textos.push(andaTv.currentNode);
    if (window.__listar) return textos.map((n, i) => i + ':' + n.textContent.trim()).join(' | ');
    for (const [i, novo] of Object.entries(window.__tv || {})) if (textos[i]) textos[i].textContent = novo;
    // o aviso de "abaixo da meta" tinha um ícone de alerta; com a meta em dia ele sai
    for (const n of textos) if (n.textContent.trim() === 'acima da meta') n.parentElement?.parentElement?.querySelectorAll('svg').forEach(svg => svg.remove());
    // as últimas vendas (depois da participação) ganham valores próprios
    const ultimas = [26, 21, 33]; let u = 0;
    textos.slice(96).forEach(n => { if (/R\$ \d+ mil/.test(n.textContent) && u < ultimas.length) n.textContent = n.textContent.replace(/R\$ \d+ mil/, `R$ ${ultimas[u++]} mil`); });
    const larguras = (seletor, valores, prop = '--largura') => document.querySelectorAll(seletor).forEach((el, i) => { if (valores[i] !== undefined) el.style.setProperty(prop, valores[i] + '%'); });
    larguras('[data-parte="tv-barra-cheio"]', [79, 100, 88, 80, 73, 68]);
    larguras('[data-parte="tv-barra-marca"]', [70], '--posicao');
    larguras('[data-parte="tv-dupla-venda"]', [94, 76, 83, 69, 64]);
    larguras('[data-parte="tv-dupla-covenda"]', [6, 8, 0, 4, 3]);
    // quem estava sem venda aparecia apagado; agora todos produzem
    for (const i of [46, 63, 67, 89, 94]) if (textos[i]?.parentElement) { textos[i].parentElement.style.color = '#FFFFFF'; textos[i].parentElement.style.opacity = '1'; }
  }

  // 5. O aviso viaja dentro da imagem.
  const aviso = document.createElement('div');
  aviso.textContent = 'DEMONSTRAÇÃO · DADOS FICTÍCIOS';
  aviso.style.cssText = 'position: fixed; left: 50%; bottom: 14px; translate: -50% 0; z-index: 99999; font: 600 12px/1 ui-monospace, monospace; letter-spacing: 0.1em; padding: 8px 14px; border-radius: 999px; background: #C8F5E0; color: #0B1120; box-shadow: 0 6px 20px #0004;';
  document.body.append(aviso);
  return /\bcais\b|wallan|darliene|rodobens|\bbtg\b|cons[óo]rcio|\bcotas?\b|assembleia|99616|investiment/i.test(document.body.innerText);
}

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5, locale: 'pt-BR', timezoneId: 'America/Sao_Paulo', reducedMotion: 'reduce' });
for (const [nome, rota] of telas.filter(t => !so || t[0] === so)) {
  const p = await ctx.newPage();
  await p.clock.setFixedTime(new Date('2026-11-03T12:00:00-03:00')); // os cenários de exemplo são desta data
  await p.goto('http://localhost:4177' + rota);
  await p.waitForLoadState('networkidle').catch(() => {});
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  if (nome === 'tv') { await p.getByText('Sala de vendas', { exact: true }).click(); await p.waitForTimeout(1500); }
  if (nome === 'tv') await p.evaluate(v => { window.__tv = v; }, TV);
  const restou = await p.evaluate(disfarcar, nome === 'tv');
  await p.waitForTimeout(200);
  await p.screenshot({ path: `${destino}/${nome}.jpg`, type: 'jpeg', quality: 82 });
  console.log(nome, restou ? 'AINDA TEM TERMO A TROCAR' : 'ok');
  if (restou) console.log('   ', (await p.evaluate(() => (document.body.innerText.match(/.{0,24}(\bcais\b|wallan|darliene|rodobens|\bbtg\b|cons[óo]rcio|\bcotas?\b|assembleia|99616|investiment).{0,24}/gi) || []).slice(0, 6).join(' | '))).replace(/\s+/g, ' '));
  await p.close();
}
await b.close();
