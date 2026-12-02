# Captura Turma 120D · OAB 49

Captura da aula gratuita (21/12) de lançamento da Turma de 120 dias do Método VDE
para a OAB 49. Feita a partir da `vde-oab48-captura` (identidade da 1ª fase) com o
fluxo da `vde-enap-captura`: captura → `/pesquisa` → `/obrigado` (botão do WhatsApp).

- Data/hora da aula e WhatsApp: [`app/config.ts`](app/config.ts)
- Headlines, datas da OAB 49, passos e depoimentos: topo de [`app/page.tsx`](app/page.tsx)
- Perguntas da pesquisa: [`app/pesquisa/questions.ts`](app/pesquisa/questions.ts)
- Endpoint recebe 2 POSTs por lead (`etapa: cadastro` e `etapa: pesquisa`). Ver `.env.example`.

```bash
npm install
npm run dev
```
