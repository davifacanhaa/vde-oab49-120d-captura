/* =========================================================
   PESQUISA DE LEAD · TURMA 120D OAB 49
   origem: 'base' = mesma pergunta/opções da pesquisa 180D OAB 49
                    (permite reaproveitar o modelo de tiers/propensão)
           'nova' = sugestão nova para esta turma
   A chave enviada pro endpoint é o próprio texto da pergunta (igual às planilhas antigas).
   ========================================================= */

export type Answers = Record<string, string>

export type Question = {
  id: string
  origem: 'base' | 'nova'
  q: string
  opts: string[]
  show?: (a: Answers) => boolean
}

export const QUESTIONS: Question[] = [
  {
    id: 'formacao',
    origem: 'base',
    q: 'É bacharel ou estudante de Direito?',
    opts: ['Bacharel', 'Estudante'],
  },
  {
    id: 'idade',
    origem: 'base',
    q: 'Qual a sua idade?',
    opts: ['18-24 anos', '25-29 anos', '30-34 anos', '35-39 anos', '40-44 anos', '45-49 anos', '50 anos ou +'],
  },
  {
    id: 'ja_fez',
    origem: 'base',
    q: 'Já fez a prova da OAB antes?',
    opts: ['Sim', 'Não. Será a primeira vez'],
  },
  {
    id: 'oab48',
    origem: 'nova',
    q: 'Você vai fazer a prova da OAB 48, no dia 10/01?',
    opts: ['Sim, vou fazer a OAB 48', 'Não, meu foco é a OAB 49'],
  },
  {
    id: 'tempo_estudo',
    origem: 'base',
    q: 'Há quanto tempo estuda pra OAB?',
    opts: ['Ainda não comecei', '1 - 6 meses', '6 meses - 1 ano', '1 - 2 anos', '2 - 3 anos', 'Mais de 3 anos'],
  },
  {
    id: 'horas',
    origem: 'nova',
    q: 'Quanto tempo você consegue estudar por dia?',
    opts: ['Menos de 1h', 'De 1h a 2h', 'De 2h a 4h', 'Mais de 4h'],
  },
  {
    id: 'dificuldade',
    origem: 'nova',
    q: 'O que mais te atrapalha na preparação hoje?',
    opts: [
      'Falta de tempo',
      'Não sei por onde começar',
      'Falta de constância',
      'Muito conteúdo pra pouco tempo',
      'Ansiedade com a prova',
    ],
  },
  {
    id: 'aluno',
    origem: 'base',
    q: 'É ou já foi aluno VDE OAB?',
    opts: ['Não', 'Já. 1ª Fase', 'Já. 2ª Fase', 'Já. 1ª e 2ª Fase'],
  },
  {
    id: 'conhece',
    origem: 'base',
    q: 'Há quanto tempo conhece o Método VDE?',
    opts: ['Conheci agora', '1 - 6 meses', '7 meses - 1 ano', '1 ano - 2 anos', 'Mais de 2 anos'],
  },
  {
    id: 'intencao',
    origem: 'base',
    q: 'Pretende entrar na Turma de 120 Dias - OAB 49?',
    opts: ['Sim!', 'Talvez', 'Não'],
  },
]

/** Pergunta aberta opcional no fim (nova) */
export const OPEN_QUESTION = 'O que você mais quer descobrir na aula ao vivo?'
