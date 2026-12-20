import { motion } from 'motion/react'
import { Icon } from '@iconify/react'
import type { FxPref, FxView, Theme } from '../types'
import { useActiveSection } from '../hooks/useActiveSection'
import { NAV } from '../lib/sections'
import FxMenu from './FxMenu'
import IconButton from './ui/IconButton'

export default function Nav({ theme, onToggleTheme, fx, onFx }: { theme: Theme; onToggleTheme: () => void; fx: FxView; onFx: (p: FxPref) => void }) {
  const active = useActiveSection()
  return (
      <header className="fixed inset-x-0 top-0 z-50 border-b border-bronze/40 bg-bg/80 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-5 gap-y-1 px-4 py-2.5 md:flex-nowrap">
          <a href="#start" className="font-serif text-2xl leading-none tracking-[0.14em]">
            FERRO<small className="mt-1 block font-sans text-[8px] tracking-[0.35em] text-gold">MOBILE BAR</small>
          </a>
          <nav className="order-3 flex w-full flex-wrap justify-center gap-x-4 gap-y-0.5 pb-1 md:order-none md:mx-auto md:w-auto md:flex-nowrap md:gap-5 md:pb-0 xl:gap-9" aria-label="Hauptnavigation">
            {NAV.map(([id, l]) => (
                <a key={id} href={`#${id}`} className={`border-b-2 py-0.5 text-[13px] transition md:py-1.5 md:text-base xl:text-lg ${active === id ? 'border-gold text-cream' : 'border-transparent text-muted hover:text-cream'}`}>{l}</a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 md:gap-3">
            <FxMenu fx={fx} onChange={onFx} />
            <IconButton
                onClick={onToggleTheme}
                title="Design wechseln"
                aria-label={theme === 'mono' ? 'Zum goldenen Design wechseln' : 'Zum Schwarz-Weiß-Design wechseln'}
            >
              <motion.span className="grid" animate={{ rotate: theme === 'gold' ? 180 : 0 }} transition={{ type: 'spring', stiffness: 200, damping: 18 }}>
                <Icon icon="ph:palette" />
              </motion.span>
            </IconButton>
            <a href="#kontakt" className="btn btn-ghost btn-shine border-gold/70 px-5 py-2.5 text-sm hover:bg-gold/10 sm:px-6 sm:text-base">
              <span className="sm:hidden">Anfrage</span>
              <span className="hidden sm:inline">Anfrage senden</span>
            </a>
          </div>
        </div>
      </header>
  )
}