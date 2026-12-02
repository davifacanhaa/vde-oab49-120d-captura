import Image from 'next/image'
import Fx from './fx'
import LeadForm from './lead-form'
import Testimonials from './testimonials'
import CountUp from './count-up'
import { EVENTO } from './config'

/* Data, hora e formato da aula ficam em app/config.ts (EVENTO). */

/* Opções de headline (troque HEADLINE_ATIVA). Posicionamento da 120D:
   tranquilidade, 2h por dia, domingos e feriados livres, 17 semanas.
   0 - O passo a passo para ser aprovado na OAB 49 estudando só 2h por dia
   1 - Descubra em 1 aula gratuita o passo a passo para ser aprovado na OAB 49
   2 - Seja aprovado na OAB 49 sem largar a sua rotina
   3 - Em 120 dias, com 2h por dia, você chega pronto na OAB 49
   4 - O cronograma para ser aprovado na OAB 49 estudando no seu ritmo       */
const HEADLINE_ATIVA = 0

const HEADLINES = [
  <>O passo a passo para ser aprovado na <span className="grad-text">OAB&nbsp;49</span> estudando só <span className="grad-text">2h por&nbsp;dia</span>.</>,
  <>Descubra em <span className="grad-text">1 aula&nbsp;gratuita</span> o passo a passo para ser aprovado na <span className="grad-text">OAB&nbsp;49</span>.</>,
  <>Seja aprovado na <span className="grad-text">OAB&nbsp;49</span> sem largar a sua <span className="grad-text">rotina</span>.</>,
  <>Em <span className="grad-text">120 dias</span>, com 2h por dia, você chega pronto na <span className="grad-text">OAB&nbsp;49</span>.</>,
  <>O cronograma para ser aprovado na <span className="grad-text">OAB&nbsp;49</span> estudando no <span className="grad-text">seu&nbsp;ritmo</span>.</>,
]

/* Calendário OAB 49 (divulgado pela OAB em 21/05/2026; confirmar no edital).
   Início do cronograma 120D confirmado pelo Davi em 02/12/2026. */
const DATAS = [
  { lab: 'Edital', day: '22/01/2027', desc: 'Publicação prevista do edital do 49º Exame de Ordem.', hl: false },
  { lab: 'Inscrições', day: '29/01 a 05/02', desc: 'Período previsto de inscrição no site da FGV.', hl: false },
  { lab: '1ª fase', day: '09/05/2027', desc: 'Prova objetiva: 80 questões, você precisa acertar 40.', hl: true },
  { lab: 'Cronograma VDE', day: '18/01/2027', desc: 'Início do cronograma de 120 dias do Método VDE.', hl: false },
]

/* Os 5 passos são os mesmos da plataforma VDE (Resumo, Questões, Lei Seca,
   Caderno Digital, Videoaula). As descrições aqui são próprias, não as
   subheadlines curtas que aparecem dentro da plataforma. */
const PASSOS = [
  { t: 'Resumo', p: 'Você abre o tema por um resumo direto, que dá a base do assunto sem te fazer perder tempo com o que a prova não cobra.' },
  { t: 'Questões', p: 'Em seguida resolve questões daquele mesmo tema, para fixar o conteúdo enquanto se acostuma com o jeito que a banca pergunta.' },
  { t: 'Lei Seca', p: 'Mais de 90% das questões da OAB saem da lei, então a leitura dos artigos que mais caem entra no cronograma de todo dia.' },
  { t: 'Caderno Digital', p: 'Você anota na plataforma o que aprendeu e onde errou. Esse caderno vira o seu material de revisão na reta final.' },
  { t: 'Videoaula', p: 'Se ainda restou dúvida depois dos passos anteriores, a videoaula do tema entra para destravar aquele ponto específico.' },
]

/* Depoimentos reais: prints das mensagens dos alunos aprovados
   (vieram da captura da OAB 48 e citam o cronograma de 90 dias).
   TODO: trocar por prints de aprovados da Turma de 120 dias.
   Arquivos em public/depoimentos/. */
const DEPOIMENTOS = [
  { src: '/depoimentos/dep-46-pontos.png', w: 764, h: 810, alt: 'Aluna aprovada com 46 pontos: o cronograma de 90 dias foi essencial e passou de primeira.' },
  { src: '/depoimentos/dep-55-80.png', w: 1052, h: 672, alt: 'Aluna aprovada com 55 de 80 na primeira tentativa, no 9º período, com o VDE 90 dias.' },
  { src: '/depoimentos/dep-49-80.png', w: 588, h: 458, alt: 'Aluna aprovada com 49 de 80, mãe de 2 e com rotina cheia, usando o cronograma de 90 dias.' },
  { src: '/depoimentos/dep-solenidade.png', w: 834, h: 316, alt: 'Aluna aprovada depois de 2 reprovações e 4 anos de formada, com o cronograma de 90 dias.' },
  { src: '/depoimentos/dep-41-pontos.png', w: 1034, h: 380, alt: 'Aluno aprovado com 41 pontos depois do curso de 90 dias.' },
]

const IconLive = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M6.3 6.3a9 9 0 0 0 0 12.7M17.7 6.3a9 9 0 0 1 0 12.7M3.5 3.5a13 13 0 0 0 0 17M20.5 3.5a13 13 0 0 1 0 17" /></svg>
)
const IconCalendar = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4m8-4v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></svg>
)
const IconClock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
)

export default function Page() {
  return (
    <>
      <Fx />


      {/* SEÇÃO 1: Hero + captura
          (o wrapper branco existe para os cantos arredondados do hero
          revelarem branco, e não o cinza do fundo do body) */}
      <div className="hero-bleed">
      <section className="hero" id="topo">
        <div className="aurora" aria-hidden="true"><span /><span /><span /></div>
        <div className="wrap">
          <div className="hero-logo hero-in">
            <Image src="/logo-branca1f.svg" alt="Método VDE 1ª Fase" width={203} height={65} priority />
          </div>
          <h1 className="hero-in" style={{ '--delay': '0.1s' } as React.CSSProperties}>{HEADLINES[HEADLINE_ATIVA]}</h1>
          <h2 className="hero-sub hero-in" style={{ '--delay': '0.2s' } as React.CSSProperties}>
            Em <b>1 aula gratuita e ao vivo</b> no dia <b>{EVENTO.data}</b>, às{' '}
            <b>{EVENTO.hora}</b>, você vai ter acesso ao passo a passo que já
            aprovou <b>+100 mil alunos</b>.
          </h2>

          <div className="hero-meta hero-in" style={{ '--delay': '0.3s' } as React.CSSProperties}>
            <span className="meta"><span className="ck"><IconCalendar /></span>{EVENTO.data}</span>
            <span className="meta"><span className="ck"><IconClock /></span>{EVENTO.hora}</span>
            <span className="meta"><span className="ck"><IconLive /></span><span className="live-dot" aria-hidden="true" />{EVENTO.formato}</span>
          </div>

          <div className="capture hero-in" id="inscricao" style={{ '--delay': '0.42s' } as React.CSSProperties}>
            <LeadForm />
          </div>
        </div>
      </section>
      </div>

      {/* SEÇÃO 2: Datas importantes */}
      <section className="sec sec-white">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-eyebrow">Datas essenciais para a <span className="grad-text">OAB&nbsp;49</span></p>
          </div>
          <div className="dates reveal">
            {DATAS.map((d, i) => (
              <div className={`date-card${d.hl ? ' hl' : ''}`} key={d.lab} style={{ '--i': i } as React.CSSProperties}>
                <div className="lab">{d.lab}</div>
                <div className={`day${d.hl ? '' : ' grad-text'}`}>{d.day}</div>
                <div className="desc">{d.desc}</div>
              </div>
            ))}
          </div>
          <p className="date-note">Datas conforme calendário divulgado pela OAB. Podem ser ajustadas no edital.</p>
        </div>
      </section>

      {/* SEÇÃO 3: Passo a passo do Método */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head reveal">
            <h2>O passo a passo do Método que já aprovou <span className="grad-text">+100 mil&nbsp;alunos</span></h2>
            <p>É a sequência que você repete em cada tema do cronograma. Na aula eu mostro como ela cabe em 2h por dia, com domingos e feriados livres.</p>
          </div>
          <div className="timeline">
            {PASSOS.map((s, i) => (
              <div className={`tl-item reveal${i % 2 ? ' left' : ''}`} key={s.t}>
                <span className="tl-dot" />
                <div className="tl-body">
                  <span className="step-chip">{i + 1}º passo</span>
                  <h3 className="grad-text">{s.t}</h3>
                  <p>{s.p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 4: Depoimentos */}
      <section className="sec">
        <div className="wrap">
          <div className="dep-box reveal">
            <div className="dep-side">
              <h2>O que os alunos falam do <span className="grad-text">VDE 1ª&nbsp;Fase</span>?</h2>
            </div>
            <Testimonials items={DEPOIMENTOS} />
          </div>
        </div>
      </section>

      {/* SEÇÃO 5: Quem é o Método VDE (faixa com o degradê oficial da marca) */}
      <section className="sec sec-brand">
        <div className="aurora" aria-hidden="true"><span /><span /><span /></div>
        <div className="wrap">
          <div className="sec-head reveal">
            <h2>O Método VDE já aprovou <span className="grad-text">+100 mil&nbsp;alunos</span> na OAB</h2>
            <p>Você vai estudar com quem mais entende do Exame de Ordem no Brasil.</p>
          </div>
          <div className="stats reveal">
            <div className="stat" style={{ '--i': 0 } as React.CSSProperties}><strong className="grad-text"><CountUp to={100000} prefix="+" /></strong><span>aprovados na OAB</span></div>
            <div className="stat" style={{ '--i': 1 } as React.CSSProperties}><strong className="grad-text"><CountUp to={8} prefix="+" suffix=" anos" duration={1200} /></strong><span>trabalhando com o Exame de Ordem</span></div>
            <div className="stat" style={{ '--i': 2 } as React.CSSProperties}><strong className="grad-text"><CountUp to={120} prefix="+" suffix=" mil" duration={1400} /></strong><span>livros vendidos pela Editora Juspodivm</span></div>
          </div>
          <div className="cta-band reveal">
            <a className="btn btn-light btn-lg" href="#inscricao">Quero minha vaga na aula gratuita</a>
          </div>
        </div>
      </section>

      <footer className="site">
        <div className="wrap foot">
          <Image src="/logo-cor1f.svg" alt="Método VDE 1ª Fase" width={140} height={36} />
          <p className="legal">
            Método VDE é um curso preparatório independente da Vício de uma
            Estudante, sem vínculo com a OAB ou a FGV. Vício de Uma Estudante ©{' '}
            {new Date().getFullYear()}. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </>
  )
}
