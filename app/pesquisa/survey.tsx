'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { loadLead, postLead, type Lead } from '../config'
import { QUESTIONS, OPEN_QUESTION, type Answers } from './questions'

export default function Survey() {
  const router = useRouter()
  const [lead, setLead] = useState<Lead | null>(null)
  const [answers, setAnswers] = useState<Answers>({})
  const [step, setStep] = useState(0)
  const [open, setOpen] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    const l = loadLead()
    if (!l) router.replace('/')
    else setLead(l)
  }, [router])

  // Lista de perguntas visíveis depende das respostas (ex.: OAB só pra quem é do Direito)
  const visible = useMemo(() => QUESTIONS.filter((q) => !q.show || q.show(answers)), [answers])
  // Total começa no máximo e só diminui (perguntas condicionais ainda sem resposta contam)
  const pending = QUESTIONS.filter((q) => q.show && !q.show(answers) && !answers.formacao).length
  const total = visible.length + pending + 1 // +1 = pergunta aberta
  const isOpenStep = step >= visible.length
  const current = visible[step]
  // Barra com ease-out: anda rápido no começo e desacelera no fim (sem mostrar contagem)
  const ratio = step / total
  const progress = Math.max(8, Math.round((1 - Math.pow(1 - ratio, 2)) * 100))

  function choose(opt: string) {
    const next = { ...answers, [current.id]: opt }
    // Limpa respostas de perguntas que deixaram de aparecer
    const nowVisible = QUESTIONS.filter((q) => !q.show || q.show(next)).map((q) => q.id)
    for (const k of Object.keys(next)) if (!nowVisible.includes(k)) delete next[k]
    setAnswers(next)
    setStep(step + 1)
    window.scrollTo({ top: 0 })
  }

  async function finish() {
    if (!lead) return
    setSending(true)
    const respostas: Record<string, string> = {}
    for (const q of QUESTIONS) if (answers[q.id]) respostas[q.q] = answers[q.id]
    if (open.trim()) respostas[OPEN_QUESTION] = open.trim()
    try {
      await postLead({ etapa: 'pesquisa', ...lead, ...respostas })
    } catch {
      // A pesquisa não pode travar o lead: segue pro obrigado mesmo se o envio falhar
    }
    router.push('/obrigado')
  }

  if (!lead) return null

  const firstName = lead.nome.trim().split(/\s+/)[0]

  return (
    <div className="survey">
      <div className="survey-top">
        <p className="survey-kicker">
          {step === 0 ? `Inscrição feita, ${firstName}!` : 'Pesquisa rápida'}
        </p>
        {step === 0 && (
          <p className="survey-intro">
            Antes de liberar o material dos temas mais cobrados na OAB, responde umas perguntas rápidas. Leva menos de 1 minuto e me ajuda a preparar a aula pra você.
          </p>
        )}
        <div className="survey-bar" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
      </div>

      <div className="survey-card" key={step}>
        {!isOpenStep ? (
          <>
            <h2 className="survey-q">{current.q}</h2>
            <div className="survey-opts">
              {current.opts.map((opt) => (
                <button
                  type="button"
                  key={opt}
                  className={`survey-opt${answers[current.id] === opt ? ' sel' : ''}`}
                  onClick={() => choose(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className="survey-q">{OPEN_QUESTION}</h2>
            <p className="survey-hint">Opcional. Escreve do seu jeito.</p>
            <textarea
              className="survey-text"
              rows={4}
              value={open}
              onChange={(e) => setOpen(e.target.value)}
              placeholder="Ex.: como encaixar 2h de estudo na minha rotina"
              maxLength={600}
            />
            <button type="button" className="btn btn-primary btn-block" disabled={sending} onClick={finish}>
              {sending ? 'Enviando...' : 'Enviar respostas'}
            </button>
          </>
        )}
      </div>

      {step > 0 && (
        <button type="button" className="survey-back" onClick={() => setStep(step - 1)} disabled={sending}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7M19 12H5" /></svg>
          Voltar
        </button>
      )}
    </div>
  )
}
