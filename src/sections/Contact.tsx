import { Icon } from '@iconify/react'
import type { FormEvent } from 'react'
import type { Content, Named } from '../content'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'

export default function Contact({ contact: ct, events }: { contact: Content['contact']; events: Named[] }) {
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const lines: string[] = []
    new FormData(e.currentTarget).forEach((v, k) => lines.push(`${k}: ${v}`))
    const body = lines.join('\n')
    location.href = `mailto:${ct.email}?subject=${encodeURIComponent('Anfrage FERRO Mobile Bar')}&body=${encodeURIComponent(body)}`
  }
  return (
    <Section id="kontakt">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
        <Reveal>
          <h2 className="text-4xl leading-tight md:text-5xl">Jetzt unverbindlich anfragen</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted md:text-xl">Teilen Sie uns Ihre Wünsche mit – wir beraten Sie gerne persönlich.</p>
          <div className="mt-8 grid gap-4">
            {[
              { ic: 'ph:whatsapp-logo', t: ct.phone, href: `https://wa.me/${ct.whatsapp}` },
              { ic: 'ph:envelope-simple', t: ct.email, href: `mailto:${ct.email}` },
              { ic: 'ph:map-pin', t: ct.address },
            ].map((x) => {
              const inner = (
                <>
                  <span className="grid h-14 w-14 flex-none place-items-center rounded-full border border-gold/60 text-gold"><Icon icon={x.ic} className="text-3xl" /></span>
                  <span className="min-w-0 break-words text-lg md:text-xl">{x.t}</span>
                </>
              )
              const cls = 'flex items-center gap-4 rounded-2xl border border-bronze/50 bg-card p-4 transition'
              return x.href
                ? <a key={x.ic} href={x.href} className={`${cls} hover:border-gold`}>{inner}</a>
                : <p key={x.ic} className={cls}>{inner}</p>
            })}
          </div>
        </Reveal>
        <form onSubmit={send} className="grid gap-4 rounded-2xl border border-bronze/50 bg-card p-6 sm:grid-cols-2 md:p-8">
          <input className="input text-base md:text-lg" name="Name" placeholder="Name *" required />
          <input className="input text-base md:text-lg" name="Kontakt" placeholder="E-Mail oder Telefon *" required />
          <input className="input text-base md:text-lg" name="Datum" type="date" required aria-label="Datum" />
          <input className="input text-base md:text-lg" name="Ort" placeholder="Veranstaltungsort *" required />
          <input className="input text-base md:text-lg" name="Gäste" type="number" min="1" placeholder="Anzahl Gäste *" required />
          <select className="input text-base md:text-lg" name="Art" required defaultValue="">
            <option value="" disabled>Art der Veranstaltung *</option>
            {events.map((e) => <option key={e.id}>{e.name}</option>)}
          </select>
          <textarea className="input min-h-36 text-base md:text-lg sm:col-span-2" name="Nachricht" placeholder="Ihre Nachricht / Wünsche …" />
          <button className="btn py-4 text-base md:text-lg sm:col-span-2">Anfrage senden</button>
        </form>
      </div>
    </Section>
  )
}
