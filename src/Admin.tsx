import { useState, type ChangeEvent, type ReactNode } from 'react'
import { Icon } from '@iconify/react'
import { defaults, newId, type Content, type Media } from './content'
import { signOut } from 'firebase/auth'
import { auth } from './firebase'

// Bild verkleinern (max. 1200px, JPEG) – spart Speicher
const shrink = (file: File): Promise<string> => new Promise((res) => {
    const r = new FileReader()
    r.onload = () => {
        const im = new Image()
        im.onload = () => {
            const s = Math.min(1, 1200 / Math.max(im.width, im.height))
            const cv = document.createElement('canvas')
            cv.width = im.width * s
            cv.height = im.height * s
            cv.getContext('2d')!.drawImage(im, 0, 0, cv.width, cv.height)
            res(cv.toDataURL('image/jpeg', 0.8))
        }
        im.src = r.result as string
    }
    r.readAsDataURL(file)
})

function Img({ value, onChange }: { value: string; onChange: (v: string) => void }) {
    return (
        <label className="flex cursor-pointer items-center gap-3">
      <span
          className="grid h-16 w-16 flex-none place-items-center overflow-hidden rounded-lg border border-bronze/60 bg-black/30 bg-cover bg-center"
          style={value ? { backgroundImage: `url(${value})` } : undefined}
      >
        {!value && <Icon icon="ph:image" className="text-2xl text-muted" />}
      </span>
            <span className="text-sm text-gold">{value ? 'Foto ändern' : 'Foto wählen'}</span>
            <input
                type="file" accept="image/*" hidden
                onChange={async (e) => { const f = e.target.files?.[0]; if (f) onChange(await shrink(f)) }}
            />
        </label>
    )
}

const Field = ({ label, children }: { label: string; children: ReactNode }) => (
    <label className="grid gap-1 text-sm text-muted">{label}{children}</label>
)

type FieldDef<T> = { key: keyof T & string; label?: string; type?: 'image' | 'textarea' | 'check' }

// Generischer Listen-Editor: hinzufügen, löschen, Reihenfolge ändern
function List<T extends { id: string }>({ items, onChange, fields, blank }: {
    items: T[]
    onChange: (v: T[]) => void
    fields: FieldDef<T>[]
    blank: Omit<T, 'id'>
}) {
    const set = (i: number, k: keyof T, v: string | boolean) => onChange(items.map((x, j) => (j === i ? { ...x, [k]: v } : x)))
    const move = (i: number, d: number) => {
        const a = [...items]
        const j = i + d
        if (j < 0 || j >= a.length) return
            ;[a[i], a[j]] = [a[j], a[i]]
        onChange(a)
    }
    return (
        <div className="grid gap-3">
            {items.map((it, i) => (
                <div key={it.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-bronze/40 bg-card p-3">
                    {fields.map((f) => {
                        const val = String(it[f.key] ?? '')
                        if (f.type === 'image') return <Img key={f.key} value={val} onChange={(v) => set(i, f.key, v)} />
                        if (f.type === 'check') return (
                            <label key={f.key} className="flex items-center gap-2 text-sm text-muted">
                                <input type="checkbox" checked={Boolean(it[f.key])} onChange={(e) => set(i, f.key, e.target.checked)} /> {f.label}
                            </label>
                        )
                        if (f.type === 'textarea') return <textarea key={f.key} className="input min-h-24 basis-full" placeholder={f.label} value={val} onChange={(e) => set(i, f.key, e.target.value)} />
                        return <input key={f.key} className="input min-w-[160px] flex-1" placeholder={f.label} value={val} onChange={(e) => set(i, f.key, e.target.value)} />
                    })}
                    <div className="ml-auto flex gap-1">
                        <button className="p-2" aria-label="Nach oben" onClick={() => move(i, -1)}><Icon icon="ph:arrow-up" /></button>
                        <button className="p-2" aria-label="Nach unten" onClick={() => move(i, 1)}><Icon icon="ph:arrow-down" /></button>
                        <button className="p-2 text-red-400" aria-label="Löschen" onClick={() => onChange(items.filter((_, j) => j !== i))}><Icon icon="ph:trash" /></button>
                    </div>
                </div>
            ))}
            <button className="btn btn-ghost w-fit" onClick={() => onChange([...items, { id: newId(), ...blank } as T])}>
                <Icon icon="ph:plus" /> Hinzufügen
            </button>
        </div>
    )
}

function MediaTab({ items, onChange }: { items: Media[]; onChange: (v: Media[]) => void }) {
    const [url, setUrl] = useState('')
    const addPhotos = async (e: ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files ?? [])
        const added: Media[] = []
        for (const f of files) added.push({ id: newId(), type: 'image', src: await shrink(f), alt: '' })
        onChange([...added, ...items]) // neueste zuerst
        e.target.value = ''
    }
    const addVideo = () => {
        if (!url.trim()) return
        onChange([{ id: newId(), type: 'video', src: url.trim(), alt: '' }, ...items])
        setUrl('')
    }
    const setAlt = (i: number, alt: string) => onChange(items.map((x, j) => (j === i ? { ...x, alt } : x)))
    const setSrc = (i: number, src: string) => onChange(items.map((x, j) => (j === i ? { ...x, src } : x)))
    const move = (i: number, d: number) => {
        const a = [...items]
        const j = i + d
        if (j < 0 || j >= a.length) return
            ;[a[i], a[j]] = [a[j], a[i]]
        onChange(a)
    }
    return (
        <div className="grid gap-4">
            <div className="grid gap-3 rounded-xl border border-gold/50 bg-card p-4">
                <label className="btn w-fit cursor-pointer">
                    <Icon icon="ph:upload-simple" /> Fotos hochladen
                    <input type="file" accept="image/*" multiple hidden onChange={addPhotos} />
                </label>
                <div className="flex flex-wrap gap-2">
                    <input className="input min-w-[220px] flex-1" placeholder="Video-Link (.mp4) oder Pfad, z. B. /videos/hochzeit.mp4" value={url} onChange={(e) => setUrl(e.target.value)} />
                    <button className="btn btn-ghost" onClick={addVideo}><Icon icon="ph:video-camera" /> Video hinzufügen</button>
                </div>
                <p className="text-xs text-muted">Neue Fotos und Videos erscheinen als Erste in der Sektion „Letzte Events“. Videos: Datei in den Ordner public/videos legen und den Pfad hier eintragen.</p>
            </div>
            {items.map((m, i) => (
                <div key={m.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-bronze/40 bg-card p-3">
                    {m.type === 'image' ? (
                        <Img value={m.src} onChange={(v) => setSrc(i, v)} />
                    ) : (
                        <span className="grid h-16 w-16 flex-none place-items-center rounded-lg border border-bronze/60 bg-black/30">
        <Icon icon="ph:video" className="text-2xl text-muted" />
    </span>
                    )}
                    <input className="input min-w-[160px] flex-1" placeholder="Beschreibung (optional)" value={m.alt} onChange={(e) => setAlt(i, e.target.value)} />
                    <div className="ml-auto flex gap-1">
                        <button className="p-2" aria-label="Nach oben" onClick={() => move(i, -1)}><Icon icon="ph:arrow-up" /></button>
                        <button className="p-2" aria-label="Nach unten" onClick={() => move(i, 1)}><Icon icon="ph:arrow-down" /></button>
                        <button className="p-2 text-red-400" aria-label="Löschen" onClick={() => onChange(items.filter((_, j) => j !== i))}><Icon icon="ph:trash" /></button>
                    </div>
                </div>
            ))}
        </div>
    )
}

function EffectsTab({ fx, onChange }: { fx: Content['effects']; onChange: (v: Content['effects']) => void }) {
    const types = [['snow', 'Schnee', 'ph:snowflake'], ['gold', 'Goldfunken', 'ph:sparkle'], ['confetti', 'Konfetti', 'ph:confetti']] as const
    return (
        <div className="grid gap-6">
            <label className="flex items-center gap-3">
                <input type="checkbox" className="h-5 w-5" checked={fx.enabled} onChange={(e) => onChange({ ...fx, enabled: e.target.checked })} />
                Animation auf der Website anzeigen
            </label>
            <div className="flex flex-wrap gap-3">
                {types.map(([k, l, ic]) => (
                    <button
                        key={k} onClick={() => onChange({ ...fx, type: k })}
                        className={`flex items-center gap-2 rounded-full border px-5 py-2 ${fx.type === k ? 'border-gold bg-gold/15 text-cream' : 'border-bronze/50 text-muted'}`}
                    >
                        <Icon icon={ic} /> {l}
                    </button>
                ))}
            </div>
            <Field label={`Menge: ${['', 'wenig', 'normal', 'viel'][fx.density]}`}>
                <input type="range" min={1} max={3} step={1} value={fx.density} onChange={(e) => onChange({ ...fx, density: Number(e.target.value) })} />
            </Field>
            <p className="text-xs text-muted">Vorschau: Website in einem zweiten Tab öffnen und neu laden.</p>
        </div>
    )
}


const TABS = [
    ['contact', 'Kontakt', 'ph:phone'], ['hero', 'Hero-Fotos', 'ph:image'], ['drinks', 'Drinks', 'ph:martini'],
    ['events', 'Events', 'ph:confetti'], ['packs', 'Pakete', 'ph:package'], ['steps', 'So einfach geht’s', 'ph:list-numbers'], ['media', 'Letzte Events', 'ph:images'],
    ['effects', 'Effekte', 'ph:sparkle'],
] as const

export default function Admin({ content: c, setContent }: { content: Content; setContent: (c: Content) => void }) {
    const [tab, setTab] = useState<string>('contact')
    const up = <K extends keyof Content>(k: K, v: Content[K]) => setContent({ ...c, [k]: v })

    const exportJson = () => {
        const a = document.createElement('a')
        a.href = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' }))
        a.download = 'ferro-content.json'
        a.click()
    }
    const importJson = async (e: ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0]
        if (!f) return
        try { setContent({ ...defaults, ...JSON.parse(await f.text()) }) } catch { alert('Ungültige Datei') }
    }

    return (
        <div className="mx-auto min-h-screen max-w-4xl px-4 py-8">
            <header className="mb-6 flex flex-wrap items-center gap-3">
                <h1 className="text-3xl">Inhalte verwalten</h1>
                <span className="text-sm text-gold">Änderungen werden automatisch gespeichert</span>
                <a href="#/" className="btn btn-ghost ml-auto"><Icon icon="ph:arrow-left" /> Zur Website</a>
                <button className="btn btn-ghost" onClick={() => signOut(auth)}>
                    <Icon icon="ph:sign-out" /> Abmelden
                </button>
            </header>

                <nav className="mb-6 flex flex-wrap gap-2">
                {TABS.map(([k, l, ic]) => (
                    <button
                        key={k} onClick={() => setTab(k)}
                        className={`flex flex-none items-center gap-2 rounded-full border px-4 py-2 text-sm ${tab === k ? 'border-gold bg-gold/15 text-cream' : 'border-bronze/50 text-muted'}`}
                    >
                        <Icon icon={ic} /> {l}
                    </button>
                ))}
            </nav>

            {tab === 'effects' && <EffectsTab fx={c.effects} onChange={(v) => up('effects', v)} />}

            {tab === 'contact' && (
                <div className="grid gap-4 sm:grid-cols-2">
                    {([['email', 'E-Mail'], ['phone', 'Telefonnummer'], ['whatsapp', 'WhatsApp (nur Ziffern, z. B. 49176…)'], ['address', 'Adresse / Einsatzgebiet']] as const).map(([k, l]) => (
                        <Field key={k} label={l}>
                            <input className="input" value={c.contact[k]} onChange={(e) => up('contact', { ...c.contact, [k]: e.target.value })} />
                        </Field>
                    ))}
                </div>
            )}
            {tab === 'hero' && (
                <div className="grid gap-5">
                    <Field label="Hero links (Cocktails)"><Img value={c.hero.img1} onChange={(v) => up('hero', { ...c.hero, img1: v })} /></Field>
                    <Field label="Hero rechts (Event / Bar)"><Img value={c.hero.img2} onChange={(v) => up('hero', { ...c.hero, img2: v })} /></Field>
                </div>
            )}
            {tab === 'drinks' && <List items={c.drinks} onChange={(v) => up('drinks', v)} blank={{ name: '', img: '', text: '' }} fields={[{ key: 'img', type: 'image' }, { key: 'name', label: 'Name des Drinks' }, { key: 'text', label: 'Beschreibung / Zutaten' }]} />}
            {tab === 'events' && <List items={c.events} onChange={(v) => up('events', v)} blank={{ name: '', img: '', text: '' }} fields={[{ key: 'img', type: 'image' }, { key: 'name', label: 'Art des Events' }, { key: 'text', label: 'Kurzbeschreibung' }]} />}
            {tab === 'packs' && <List items={c.packs} onChange={(v) => up('packs', v)} blank={{ name: '', price: '', featured: false, features: '' }} fields={[{ key: 'name', label: 'Name des Pakets' }, { key: 'price', label: 'Preis (z. B. ab 45 € pro Person)' }, { key: 'featured', type: 'check', label: 'Hervorheben' }, { key: 'features', type: 'textarea', label: 'Leistungen – eine Zeile pro Punkt' }]} />}
            {tab === 'steps' && <List items={c.steps} onChange={(v) => up('steps', v)} blank={{ title: '', sub: '' }} fields={[{ key: 'title', label: 'Titel' }, { key: 'sub', label: 'Untertitel (optional)' }]} />}
            {tab === 'media' && <MediaTab items={c.media} onChange={(v) => up('media', v)} />}

            <footer className="mt-10 flex flex-wrap gap-3 border-t border-bronze/30 pt-5">
                <button className="btn btn-ghost" onClick={exportJson}><Icon icon="ph:download-simple" /> Export (JSON)</button>
                <label className="btn btn-ghost cursor-pointer"><Icon icon="ph:upload-simple" /> Import<input type="file" accept=".json" hidden onChange={importJson} /></label>
                <button className="btn btn-ghost text-red-300" onClick={() => confirm('Alle Änderungen zurücksetzen?') && setContent(defaults)}>
                    <Icon icon="ph:arrow-counter-clockwise" /> Zurücksetzen
                </button>
            </footer>
        </div>
    )
}