import type { Named, Step } from '../content'
import Photo from '../components/ui/Photo'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import Title from '../components/ui/Title'

export default function Events({ events, steps, onOpen }: { events: Named[]; steps: Step[]; onOpen: (index: number) => void }) {
  return (
    <Section id="events">
      <Title>Für welche Events?</Title>
      <div className="flex flex-wrap justify-center gap-5">
        {events.map((e, i) => (
          <Reveal key={e.id} className="w-full sm:w-[calc(50%_-_0.625rem)] lg:w-[calc(33.333%_-_0.84rem)]">
            <button
              type="button"
              onClick={() => onOpen(i)}
              aria-label={`${e.name} vergrößern`}
              className="block w-full cursor-zoom-in"
            >
              <Photo src={e.img} grad="from-card to-bg2" className="aspect-[4/3] rounded-2xl border border-bronze/50 hover:border-gold">
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-5 pb-5 pt-16 text-center font-serif text-3xl md:text-4xl">{e.name}</span>
              </Photo>
            </button>
            {e.text && <p className="mt-4 text-center text-lg leading-relaxed text-muted md:text-xl">{e.text}</p>}
          </Reveal>
        ))}
      </div>
      <h2 className="mb-12 mt-24 text-center text-4xl md:text-5xl">So einfach geht’s</h2>
      <ol className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <Reveal key={s.id}>
            <li className="h-full rounded-2xl border border-bronze/50 bg-card px-5 py-8 text-center">
              <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full border-2 border-gold font-serif text-3xl text-gold md:h-20 md:w-20 md:text-4xl">{i + 1}</span>
              <p className="font-serif text-2xl leading-snug md:text-3xl">{s.title}</p>
              {s.sub && <small className="mt-2 block text-base text-muted md:text-lg">{s.sub}</small>}
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
