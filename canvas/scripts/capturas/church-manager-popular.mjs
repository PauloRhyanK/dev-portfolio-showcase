// Preenche a igreja de demonstração (banco temporário, só neste computador) com dados fictícios.
const API = 'http://localhost:3055/api';
const entra = await fetch(`${API}/auth/login`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: process.env.ADMIN_SEED_EMAIL, password: process.env.ADMIN_SEED_PASSWORD }) });
const { accessToken } = await entra.json();
if (!accessToken) throw new Error('login falhou: ' + entra.status);
const chama = async (metodo, caminho, corpo) => {
  const r = await fetch(`${API}/admin/tenants/me/${caminho}`, { method: metodo, headers: { 'content-type': 'application/json', authorization: `Bearer ${accessToken}` }, body: corpo ? JSON.stringify(corpo) : undefined });
  const t = await r.text(); let j; try { j = JSON.parse(t); } catch { j = t; }
  if (!r.ok) { console.log('FALHOU', metodo, caminho, r.status, String(t).slice(0, 300)); return null; }
  return j;
};
const eventos = [];
for (const e of [
  { title: 'Encontro de Casais', shortDescription: 'Uma noite para fortalecer a vida a dois.', description: 'Jantar, louvor e uma palavra para casais.', format: 'IN_PERSON', date: '2026-12-19', timeStart: '19:30', timeEnd: '22:00', location: 'Templo central', tags: ['casais'], published: true },
  { title: 'Conferência de Jovens', shortDescription: 'Dois dias de palavra, louvor e comunhão.', format: 'IN_PERSON', date: '2027-01-16', timeStart: '18:00', timeEnd: '22:00', location: 'Auditório', tags: ['jovens'], published: true },
  { title: 'Retiro de Líderes', shortDescription: 'Planejamento do ano com a liderança.', format: 'IN_PERSON', date: '2027-02-06', timeStart: '08:00', timeEnd: '17:00', location: 'Sítio Esperança', tags: ['liderança'], published: false },
]) { const r = await chama('POST', 'events', e); if (r) eventos.push(r); }
console.log('eventos', eventos.length, eventos[0] ? Object.keys(eventos[0]).slice(0, 8).join(',') : '');
const ev = eventos[0];
if (ev) {
  const inteira = await chama('POST', `events/${ev.id}/ticket-types`, { name: 'Casal', description: 'Entrada para duas pessoas, com jantar.', priceCents: 12000, quantityTotal: 80, visibility: 'PUBLIC', active: true });
  const individual = await chama('POST', `events/${ev.id}/ticket-types`, { name: 'Individual', priceCents: 7000, quantityTotal: 40, visibility: 'PUBLIC', active: true });
  const cortesia = await chama('POST', `events/${ev.id}/ticket-types`, { name: 'Equipe de apoio', description: 'Voluntários da noite.', priceCents: 0, quantityTotal: 30, visibility: 'PRIVATE', active: true });
  console.log('ingressos', [inteira, individual, cortesia].filter(Boolean).length);
  if (cortesia) {
    const emitidos = await chama('POST', `checkin/events/${ev.id}/issue-free-tickets`, { ticketTypeId: cortesia.id, holderNames: ['Ana Beatriz Lemos', 'Caio Ferraz', 'Débora Antunes', 'Elias Moura', 'Fabiana Rios', 'Heitor Sampaio', 'Isadora Pires', 'Joaquim Teles', 'Lívia Cordeiro', 'Mateus Aragão'] });
    const lista = Array.isArray(emitidos) ? emitidos : emitidos?.tickets ?? emitidos?.items ?? [];
    console.log('emitidos', lista.length, emitidos && !Array.isArray(emitidos) ? Object.keys(emitidos).join(',') : '');
    for (const t of lista.slice(0, 4)) await chama('POST', `checkin/tickets/${t.id ?? t.ticketId}/checkin`);
  }
}
const musicas = [];
for (const title of ['Canção da Manhã', 'Graça que Alcança', 'Caminho de Volta', 'Teu Nome é Abrigo', 'Santo Lugar', 'Rio de Paz']) { const r = await chama('POST', 'worship/songs', { title }); if (r) musicas.push(r); }
console.log('musicas', musicas.length);
const culto = await chama('POST', 'worship/services', { date: '2026-12-13', startTime: '19:00' });
if (culto) {
  await chama('PUT', `worship/services/${culto.id}`, { name: 'Culto de domingo, noite' });
  const m = await chama('PUT', `worship/services/${culto.id}/moments`, { moments: [
    { name: 'Antes do culto', kind: 'PRE_SERVICE', durationMinutes: 15 },
    { name: 'Abertura e oração', kind: 'GENERIC', durationMinutes: 5 },
    { name: 'Canção da Manhã', kind: 'SONG', durationMinutes: 5, songId: musicas[0]?.id },
    { name: 'Graça que Alcança', kind: 'SONG', durationMinutes: 6, songId: musicas[1]?.id },
    { name: 'Teu Nome é Abrigo', kind: 'SONG', durationMinutes: 5, songId: musicas[3]?.id },
    { name: 'Avisos', kind: 'GENERIC', durationMinutes: 5 },
    { name: 'Palavra', kind: 'SERMON', durationMinutes: 40 },
    { name: 'Rio de Paz', kind: 'SONG', durationMinutes: 5, songId: musicas[5]?.id },
  ] });
  console.log('culto', culto.id ? 'criado' : '', m ? 'com roteiro' : 'sem roteiro');
}
const outro = await chama('POST', 'worship/services', { date: '2026-12-20', startTime: '10:00' });
if (outro) await chama('PUT', `worship/services/${outro.id}`, { name: 'Culto de domingo, manhã' });
const palavra = await chama('POST', 'sermons', { title: 'O caminho de volta para casa', date: '2026-12-13' });
console.log('palavra', palavra ? 'criada' : 'não criada');
console.log(JSON.stringify({ evento: ev?.id, culto: culto?.id, palavra: palavra?.id }));
