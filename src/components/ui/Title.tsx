import type { ReactNode } from 'react'
import Reveal from './Reveal'

export default function Title({ children }: { children: ReactNode }) {
  return (
    <Reveal>
      <h2 className="mb-10 text-center text-4xl">
        {children}
        <span className="mx-auto mt-3 block h-px w-52 bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
      </h2>
    </Reveal>
  )
}
