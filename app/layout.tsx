import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Método VDE | Aula gratuita: aprovado na OAB 49 com 2h por dia',
  description:
    'Aula gratuita e ao vivo no dia 21/12: o passo a passo do Método VDE para ser aprovado na 1ª fase da OAB 49 estudando 2h por dia, com a Turma de 120 dias. Inscrição gratuita.',
  openGraph: {
    title: 'Método VDE | Aula gratuita: aprovado na OAB 49 com 2h por dia',
    description:
      'O passo a passo para ser aprovado na 1ª fase da OAB 49 estudando 2h por dia. Aula gratuita e ao vivo.',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={poppins.variable}>
      <body>{children}</body>
    </html>
  )
}
