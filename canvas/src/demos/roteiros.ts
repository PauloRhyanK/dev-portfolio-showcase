import type { IdProduto } from '../lib/conteudo/produtos';

export interface Passo { titulo: string; descricao: string }

export const ROTEIROS: Record<Exclude<IdProduto, 'agroflow'>, Passo[]> = {
  'crm-os': [
    { titulo: 'Arrastar a oportunidade para a próxima etapa do funil', descricao: 'O funil tem oito etapas. Cada cartão mostra onde a oportunidade está e o que falta.' },
    { titulo: 'Registrar um contato: a próxima tarefa é criada sozinha', descricao: 'A cadência define quando voltar a falar com o cliente. Ninguém precisa lembrar.' },
    { titulo: 'Passar de quem prospecta para quem vende, com o histórico junto', descricao: 'A reunião é marcada e quem vende recebe tudo o que já foi conversado.' },
    { titulo: 'A meta do dia aparece na TV da sala', descricao: 'O time e quem gerencia veem o mesmo número, na mesma hora.' },
  ],
  'church-manager': [
    { titulo: 'Abrir um evento com ingressos', descricao: 'Tipos de ingresso, cupons e os campos que a inscrição precisa.' },
    { titulo: 'Fazer o check-in de um inscrito na entrada', descricao: 'Quem está na porta encontra o inscrito e confirma a presença.' },
    { titulo: 'Montar o roteiro do culto arrastando músicas de um modelo', descricao: 'O modelo traz a estrutura do culto. As músicas entram na ordem certa.' },
    { titulo: 'Gerar os slides da pregação a partir do texto', descricao: 'O texto da pregação vira slides no padrão da igreja.' },
  ],
};
