import { motion } from 'motion/react'
import { Icon } from '@iconify/react'
import type { Content } from '../content'
import Photo from '../components/ui/Photo'

export default function Hero({ hero }: { hero: Content['hero'] }) {
  return (
    <section id="start" className="relative grid min-h-screen grid-cols-1 md:grid-cols-2">
      <Photo src={hero.img1} grad="from-ph1 to-deep" className="min-h-[50vh]" />
      <Photo src={hero.img2} grad="from-ph3 via-ph1 to-deep" className="hidden min-h-[50vh] md:block" />
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-black/50 via-black/30 to-black/80 px-5 pt-28 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
          <p className="mb-4 text-xs tracking-[0.35em] text-gold">FERRO · PREMIUM MOBILE BAR</p>
          <h1 className="mx-auto max-w-[15ch] text-[clamp(2.2rem,6vw,4.6rem)] leading-tight">Ihr All-Inclusive Cocktailbar für unvergessliche Feiern</h1>
          <p className="mx-auto my-5 max-w-[40ch] text-lg">Exklusive Drinks. Perfekter Service. Besondere Momente.</p>
          <a href="#pakete" className="btn">Pakete ansehen <Icon icon="ph:arrow-right" /></a>
          <a href="#galerie" aria-label="Zu den letzten Events" className="mx-auto mt-10 grid h-11 w-11 place-items-center rounded-full border border-gold/60 text-gold transition hover:bg-gold/10"><Icon icon="ph:caret-down" /></a>
        </motion.div>
      </div>
    </section>
  )
}
