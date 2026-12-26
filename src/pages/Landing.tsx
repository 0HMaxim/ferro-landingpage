import { AnimatePresence } from 'motion/react'
import { useState } from 'react'
import Effects from '../Effects'
import type { Content, Media, Named } from '../content'
import type { FxPref, FxView, Theme } from '../types'
import { useSmoothAnchors } from '../hooks/useSmoothAnchors'
import Footer from '../components/Footer'
import Gallery from '../components/Gallery'
import Lightbox from '../components/Lightbox'
import Nav from '../components/Nav'
import Section from '../components/ui/Section'
import Title from '../components/ui/Title'
import Contact from '../sections/Contact'
import Drinks from '../sections/Drinks'
import Events from '../sections/Events'
import Hero from '../sections/Hero'
import Included from '../sections/Included'
import Packages from '../sections/Packages'
import SideNav from "../components/SideNav.tsx";
import AdminButton from "../components/AdminButton.tsx";

type Props = { c: Content; theme: Theme; onToggleTheme: () => void; fx: FxView; onFx: (p: FxPref) => void }

const toMedia = (list: Named[]): Media[] =>
  list.map((x) => ({ id: x.id, type: 'image', src: x.img, alt: x.text ? `${x.name} · ${x.text}` : x.name }))

export default function Landing({ c, theme, onToggleTheme, fx, onFx }: Props) {
  const [lb, setLb] = useState<{ items: Media[]; index: number } | null>(null)
  const drinkMedia = toMedia(c.drinks)
  const eventMedia = toMedia(c.events)
  useSmoothAnchors()
  return (
    <>
      <Nav theme={theme} onToggleTheme={onToggleTheme} fx={fx} onFx={onFx} />
        <SideNav />
        <AdminButton />
      <Effects key={theme} fx={fx} />
      <AnimatePresence>
        {lb && <Lightbox items={lb.items} index={lb.index} onClose={() => setLb(null)} onIndex={(i) => setLb({ ...lb, index: i })} />}
      </AnimatePresence>
      <main>
        <Hero hero={c.hero} />
        <Section id="galerie">
          <Title>Letzte Events</Title>
          <Gallery media={c.media} />
        </Section>
        <Included />
        <Packages packs={c.packs} />
        <Drinks drinks={c.drinks} onOpen={(index) => setLb({ items: drinkMedia, index })} />
        <Events events={c.events} steps={c.steps} onOpen={(index) => setLb({ items: eventMedia, index })} />
        <Contact contact={c.contact} events={c.events} />
      </main>
        <Footer c={c} />
    </>
  )
}
