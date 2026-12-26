import type { Content } from '../content'

const NAV = [
    ['start', 'Start'],
    ['galerie', 'Galerie'],
    ['leistungen', 'Leistungen'],
    ['pakete', 'Pakete'],
    ['drinks', 'Drinks'],
    ['events', 'Events'],
    ['kontakt', 'Kontakt'],
] as const

const link = 'transition-colors hover:text-cream'
const head = 'mb-3 text-xs uppercase tracking-[0.2em] text-cream'

export default function Footer({ c }: { c: Content }) {
    return (
        <footer className="border-t border-bronze/40 bg-deep px-6 py-10 text-sm text-muted">
            <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <span className="font-serif text-2xl tracking-[0.14em] text-cream">FERRO</span>
                    <p className="mt-3">Mobile Bar · Hamburg</p>
                    <p className="mt-1"><a href={`mailto:${c.contact.email}`} className={link}>{c.contact.email}</a></p>
                    <p className="mt-1"><a href={`tel:${c.contact.phone.replace(/\s/g, '')}`} className={link}>{c.contact.phone}</a></p>
                </div>

                <nav aria-label="Seitennavigation">
                    <h3 className={head}>Navigation</h3>
                    <ul className="grid gap-2">
                        {NAV.map(([id, label]) => (
                            <li key={id}><a href={`#${id}`} className={link}>{label}</a></li>
                        ))}
                    </ul>
                </nav>

                <div>
                    <h3 className={head}>Leistungen</h3>
                    <ul className="grid gap-2">
                        {c.formats.map((f) => (
                            <li key={f.id}><a href="#leistungen" className={link}>{f.name}</a></li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className={head}>Pakete</h3>
                    <ul className="grid gap-2">
                        {c.packs.map((p) => (
                            <li key={p.id}><a href="#pakete" className={link}>{p.name}</a></li>
                        ))}
                    </ul>
                    <h3 className={`${head} mt-6`}>Rechtliches</h3>
                    <ul className="grid gap-2">
                        <li><a href="#/impressum" className={link}>Impressum</a></li>
                        <li><a href="#/datenschutz" className={link}>Datenschutz</a></li>
                        <li><a href="#/admin" className={link}>Admin</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}