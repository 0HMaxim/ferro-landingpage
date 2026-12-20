import { Icon } from '@iconify/react'
import type { Pack } from '../content'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import Title from '../components/ui/Title'

export default function Packages({ packs }: { packs: Pack[] }) {
    return (
        <Section id="pakete">
            <Title>Unsere Pakete</Title>
            <div className="grid gap-5 md:grid-cols-3">
                {packs.map((p) => (
                    <Reveal key={p.id} className={`flex flex-col gap-3 rounded-2xl border bg-card p-8 ${p.featured ? 'border-gold shadow-[0_0_36px_rgb(var(--c-gold)/0.15)] md:-translate-y-2' : 'border-bronze/50'}`}>
                        <h3 className="text-3xl">{p.name}</h3>
                        <p className="text-gold">{p.price}</p>
                        <ul className="grid gap-2 text-muted">
                            {p.features.split('\n').filter(Boolean).map((f) => <li key={f} className="flex gap-2"><Icon icon="ph:check" className="mt-1 flex-none text-gold" />{f}</li>)}
                        </ul>
                        {/* Hervorgehobene Pakete: Button mit Lichtreflex und Puls (CSS: .btn-shine in index.css) */}
                        <a href="#kontakt" className={`btn mt-auto ${p.featured ? 'btn-shine' : 'btn-ghost'}`}>Angebot anfragen</a>
                    </Reveal>
                ))}
            </div>
        </Section>
    )
}