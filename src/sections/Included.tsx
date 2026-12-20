import { Icon } from '@iconify/react'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import Title from '../components/ui/Title'

const INCL: [string, string][] = [['ph:martini', 'Bartender & Team'], ['ph:storefront', 'Mobile Barstation'], ['ph:wine', 'Cocktails & Getränke'], ['ph:snowflake', 'Gläser, Eis & Zubehör'], ['ph:diamond', 'Dekoration & Ambiente'], ['ph:broom', 'Service & Reinigung']]

export default function Included() {
  return (
    <Section id="leistungen" className="bg-bg2">
      <Title>Was ist inklusive?</Title>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
        {INCL.map(([ic, l]) => (
          <Reveal key={l} className="text-center">
            <span className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-full border border-bronze/50 bg-card md:h-24 md:w-24">
              <Icon icon={ic} className="text-4xl text-gold md:text-5xl" />
            </span>
            <p className="font-serif text-xl leading-snug md:text-2xl">{l}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
