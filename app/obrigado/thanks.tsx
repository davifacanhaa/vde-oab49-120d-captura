'use client'

import { useEffect, useState } from 'react'
import { EVENTO, loadLead, whatsappLink } from '../config'

export default function Thanks() {
  const [firstName, setFirstName] = useState('')

  useEffect(() => {
    const l = loadLead()
    if (l?.nome) setFirstName(l.nome.trim().split(/\s+/)[0])
  }, [])

  return (
    <div className="thanks">
      <span className="thanks-step">Último passo</span>
      <h1>
        {firstName ? `${firstName}, falta` : 'Falta'} só{' '}
        <span className="grad-text">um clique.</span>
      </h1>
      <p className="thanks-sub">
        Clica no botão abaixo e manda a mensagem que já vai estar escrita no
        WhatsApp. É por lá que você recebe o <b>material com os temas mais
        cobrados na prova da OAB</b> e o <b>link da aula do dia {EVENTO.data}</b>.
      </p>

      <a className="btn btn-wa btn-lg btn-block" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg>
        Iniciar conversa no WhatsApp
      </a>
      <p className="thanks-note">Sem essa mensagem, o material e o link da aula não chegam até você.</p>

      <div className="thanks-list">
        <div className="thanks-item">
          <span className="n">1</span>
          <span><b>Inscrição na aula</b> confirmada</span>
          <span className="ok">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
          </span>
        </div>
        <div className="thanks-item">
          <span className="n">2</span>
          <span><b>Pesquisa</b> respondida</span>
          <span className="ok">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
          </span>
        </div>
        <div className="thanks-item pending">
          <span className="n">3</span>
          <span><b>Mensagem no WhatsApp</b> pra receber o material dos temas mais cobrados</span>
          <span className="dot" />
        </div>
      </div>
    </div>
  )
}
