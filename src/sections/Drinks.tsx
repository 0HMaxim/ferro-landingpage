import type { Named } from '../content'
import DrinkCard from '../components/DrinkCard'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import Title from '../components/ui/Title'

export default function Drinks({ drinks, onOpen }: { drinks: Named[]; onOpen: (index: number) => void }) {
  return (
    <Section id="drinks" className="bg-bg2">
      <Title>Unsere Cocktail-Klassiker &amp; Signature Drinks</Title>
      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {drinks.map((d, i) => (
          <Reveal key={d.id}><DrinkCard d={d} onOpen={() => onOpen(i)} /></Reveal>
        ))}
      </div>
    </Section>
  )
}
