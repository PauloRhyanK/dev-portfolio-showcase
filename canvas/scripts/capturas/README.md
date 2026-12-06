# Capturas das telas dos produtos

As imagens em `site/src/assets/telas/` foram tiradas dos produtos rodando neste computador, sempre com dados fictícios. Estes são os roteiros usados, guardados para refazer as capturas quando os produtos mudarem.

Regras:

- Nenhuma captura pode mostrar nome, telefone, marca ou dado real de cliente.
- Não basta trocar nomes e números: a demonstração tem que ficar distante da realidade do cliente, a ponto de ele não reconhecer a própria operação.
- Toda demonstração leva o aviso de dados demonstrativos, na imagem ou ao lado dela.

| Produto | Como roda | O que garante dados fictícios |
|---|---|---|
| CRM OS | `npm run dev` em `~/projects/CAISv2/front` (porta 4177), depois `crm-os.mjs` | Parte dos cenários de exemplo do repositório e os transforma numa caixa de demonstração: outro ramo (planos e contratos), clientes viram empresas fictícias, vendedores viram "Demo", equipes viram cores, todos os valores mudam de escala e as datas mudam de mês. As cores são as originais do produto (o Paulo preferiu assim). Na TV, os números mostram uma campanha indo bem: meta em 79%, todos os vendedores produzindo. O aviso "demonstração · dados fictícios" fica dentro da imagem |
| Church Manager | API e painel de `~/projects/churchmanager` apontados para um Postgres temporário, com `prisma migrate deploy` e `prisma/seed.ts`; depois `church-manager-popular.mjs` e `church-manager-fotos.mjs` | Banco novo e vazio, só com a igreja de demonstração; eventos, inscritos, músicas e culto são inventados pelo roteiro |
| Ponte do Culto | `ponte-simulacao.py`, que sobe `apps/ponte/pc` no modo de simulação do repositório (porta 5388), depois `ponte-fotos.mjs` | OBS, Holyrics e luz simulados; os títulos de música do exemplo são trocados por títulos inventados |
| AgroFlow | Capturas antigas, já publicadas no site atual | Dados de demonstração |

Cuidados ao refazer:

- Nunca apontar a API do Church Manager para o banco de desenvolvimento ou de produção: confira na saída do `prisma migrate deploy` que o banco é o temporário.
- As variáveis de acesso (`DATABASE_URL`, `ENCRYPTION_KEY`, `JWT_SECRET`, `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD`) são geradas na hora e passadas pelo ambiente; não ficam em arquivo do repositório.
- `church-manager-fotos.mjs` usa os identificadores do evento e do culto criados por `church-manager-popular.mjs`; atualize os dois no início do arquivo depois de popular.
- Os roteiros rodam com o Playwright do `canvas` (`node scripts/capturas/<arquivo>.mjs <pasta de destino>`).
