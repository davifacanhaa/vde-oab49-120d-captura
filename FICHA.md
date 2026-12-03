# Captura Turma 120D · OAB 49 · Dez/26

Aula gratuita em 21/12 às 20h. Cronograma da turma começa em 18/01/2027.

## Git

Ainda sem GitHub: repositório só local em `~/vde-oab49-120d-captura` (branch `main`). Página ainda não está no ar.

## Planilha de leads

https://docs.google.com/spreadsheets/d/1in5TRSMqDnmyHkxKCN345prNdrkjG8B2RATHm78GOOA/edit?usp=sharing

## Tags ManyChat

Pasta **120D OAB 49** (ID 34605074)

| Tag | ID |
|---|---|
| `[1f-120d-oab49_ev-12-26] lead` | 103550557 |
| `[1f-120d-oab49_ev-12-26] respondeu-pesquisa` | 103550558 |

## ActiveCampaign

Lista: **Captura VDE 1F 120D - OAB 49 Dez/26** (ID 247)

| Tag | ID |
|---|---|
| `[1f-120d-oab49_ev-12-26] lead` | 790 |
| `[1f-120d-oab49_ev-12-26] respondeu-pesquisa` | 791 |

## Fluxo

1. Formulário (nome, WhatsApp, e-mail) → envia `etapa: cadastro`
2. `/pesquisa` → envia `etapa: pesquisa` com as respostas (chave = texto da pergunta)
3. `/obrigado` → botão abre o WhatsApp com a mensagem "Quero o material dos temas mais cobrados na OAB" (palavra-chave do fluxo no ManyChat, que entrega o material e o link da aula)

Origem enviada em todo POST: `captura-1f-120d-oab49`

## Variáveis na Vercel

| Variável | Status |
|---|---|
| `NEXT_PUBLIC_LEAD_ENDPOINT` | falta configurar |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | falta configurar (só dígitos, 55 + DDD) |

Depois de configurar, refazer o deploy (`vercel --prod`), porque variável `NEXT_PUBLIC_` só entra no build.

## Pendências

- Trocar os depoimentos (ainda são prints da 90D)
- Criar o repositório no GitHub e publicar na Vercel
