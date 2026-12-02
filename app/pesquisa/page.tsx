import type { Metadata } from 'next'
import Image from 'next/image'
import Survey from './survey'

export const metadata: Metadata = {
  title: 'Método VDE | Pesquisa rápida',
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <main className="flow">
      <div className="wrap flow-wrap">
        <div className="flow-logo">
          <Image src="/logo-cor1f.svg" alt="Método VDE 1ª Fase" width={156} height={40} priority />
        </div>
        <Survey />
      </div>
    </main>
  )
}
