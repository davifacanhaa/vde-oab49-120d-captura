/* =========================================================
   CONFIGURAÇÃO GERAL DA CAPTURA TURMA 120D · OAB 49
   ========================================================= */

/** Aula ao vivo */
export const EVENTO = {
  data: '21/12',
  hora: '20h', // TODO: confirmar horário com o Davi
  formato: 'Ao vivo e gratuita',
}

/**
 * WhatsApp da página de obrigado.
 * numero: só dígitos, com 55 + DDD (ex.: 5585999990000).
 * texto: mensagem que já vem escrita quando o lead abre a conversa
 *        (serve de palavra-chave pro fluxo no ManyChat).
 */
export const WHATSAPP = {
  numero: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '',
  texto: 'Quero minha vaga na aula da Turma de 120 dias',
}

export function whatsappLink() {
  const text = encodeURIComponent(WHATSAPP.texto)
  return WHATSAPP.numero
    ? `https://wa.me/${WHATSAPP.numero}?text=${text}`
    : `https://wa.me/?text=${text}`
}

export const ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT

/* ---------- Lead da sessão (passa da captura pra pesquisa e obrigado) ---------- */
export type Lead = { nome: string; email: string; whatsapp: string }

const KEY = 'vde-120d-oab49-lead'
let memLead: Lead | null = null

export function saveLead(lead: Lead) {
  memLead = lead
  try { sessionStorage.setItem(KEY, JSON.stringify(lead)) } catch {}
}

export function loadLead(): Lead | null {
  if (memLead) return memLead
  try {
    const raw = sessionStorage.getItem(KEY)
    if (raw) memLead = JSON.parse(raw) as Lead
  } catch {}
  return memLead
}

export async function postLead(payload: Record<string, unknown>) {
  if (!ENDPOINT) return
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ origem: 'captura-1f-120d-oab49', ...payload }),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
}
