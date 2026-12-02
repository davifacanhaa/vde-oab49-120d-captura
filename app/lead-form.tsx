'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { postLead, saveLead } from './config'

/* Máscara de telefone BR: (00) 00000-0000, aceitando fixo (00) 0000-0000.
   Autopreenchimento com +55 na frente perde o código do país. */
function formatPhone(value: string) {
  let digits = value.replace(/\D/g, '')
  if (digits.length > 11 && digits.startsWith('55')) digits = digits.slice(2)
  digits = digits.slice(0, 11)
  const len = digits.length
  if (len === 0) return ''
  if (len <= 2) return `(${digits}`
  if (len <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  if (len <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

export default function LeadForm({ cta = 'Finalizar inscrição gratuita' }: { cta?: string }) {
  const router = useRouter()
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const [whatsapp, setWhatsapp] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>
    const lead = { nome: data.nome, email: data.email, whatsapp: data.whatsapp }

    setStatus('sending')
    try {
      await postLead({ etapa: 'cadastro', ...lead })
      saveLead(lead)
      router.push('/pesquisa')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="nome">Nome</label>
        <input id="nome" type="text" name="nome" placeholder="Seu nome completo" required autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="whatsapp">Número (WhatsApp)</label>
        <input
          id="whatsapp"
          type="tel"
          name="whatsapp"
          placeholder="(00) 00000-0000"
          required
          autoComplete="tel"
          inputMode="tel"
          pattern="\(\d{2}\) \d{4,5}-\d{4}"
          title="Digite o número com DDD: (00) 00000-0000"
          value={whatsapp}
          onChange={(e) => {
            e.target.setCustomValidity('')
            setWhatsapp(formatPhone(e.target.value))
          }}
          onInvalid={(e) =>
            e.currentTarget.setCustomValidity('Digite o número completo com DDD: (00) 00000-0000')
          }
        />
      </div>
      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input id="email" type="email" name="email" placeholder="Seu melhor e-mail" required autoComplete="email" />
      </div>

      <button type="submit" className="btn btn-primary btn-block" disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando...' : cta}
      </button>

      <p className="form-note">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
        100% gratuito. Seus dados estão seguros.
      </p>

      {status === 'error' && (
        <p className="form-error">Algo deu errado no envio. Tenta de novo em alguns segundos.</p>
      )}
    </form>
  )
}
