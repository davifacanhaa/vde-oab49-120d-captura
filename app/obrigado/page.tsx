import type { Metadata } from 'next'
import Image from 'next/image'
import Thanks from './thanks'

export const metadata: Metadata = {
  title: 'Método VDE | Falta um passo',
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <main className="flow">
      <div className="wrap flow-wrap">
        <div className="flow-logo">
          <Image src="/logo-cor1f.svg" alt="Método VDE 1ª Fase" width={156} height={40} priority />
        </div>
        <Thanks />
      </div>
    </main>
  )
}
