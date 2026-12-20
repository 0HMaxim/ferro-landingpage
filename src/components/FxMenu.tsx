import { AnimatePresence, motion, type Variants } from 'motion/react'
import { Icon } from '@iconify/react'
import { useEffect, useRef, useState } from 'react'
import type { FxPref, FxView } from '../types'
import IconButton from './ui/IconButton'

const FX_OPTS = [
  ['off', 'Aus', 'ph:prohibit'],
  ['snow', 'Schnee', 'ph:snowflake'],
  ['gold', 'Goldfunken', 'ph:sparkle'],
  ['confetti', 'Konfetti', 'ph:confetti'],
] as const

// Menü klappt weich auf, die Einträge laufen nacheinander ein
const menu: Variants = {
  hidden: { opacity: 0, y: -8, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.045, delayChildren: 0.05 } },
  exit: { opacity: 0, y: -6, scale: 0.97, transition: { duration: 0.12 } },
}
const item: Variants = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0 },
}

export default function FxMenu({ fx, onChange }: { fx: FxView; onChange: (p: FxPref) => void }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const down = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    addEventListener('pointerdown', down)
    addEventListener('keydown', key)
    return () => { removeEventListener('pointerdown', down); removeEventListener('keydown', key) }
  }, [open])
  const current = fx.enabled ? fx.type : 'off'
  return (
      <div ref={box} className="relative">
        <IconButton
            active={fx.enabled}
            onClick={() => setOpen((o) => !o)}
            title="Effekt wählen"
            aria-label="Effekt wählen"
            aria-haspopup="menu"
            aria-expanded={open}
        >
          <motion.span className="grid" animate={{ rotate: open ? 90 : 0 }} transition={{ type: 'spring', stiffness: 250, damping: 18 }}>
            <Icon icon="ph:sparkle" />
          </motion.span>
        </IconButton>

        <AnimatePresence>
          {open && (
              <motion.div
                  role="menu"
                  variants={menu} initial="hidden" animate="show" exit="exit"
                  className="absolute right-0 top-full z-50 mt-3 w-64 origin-top-right rounded-2xl border border-bronze/60 bg-card/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl"
              >
                {FX_OPTS.map(([k, l, ic]) => {
                  const on = current === k
                  return (
                      <motion.button
                          key={k}
                          variants={item}
                          type="button"
                          role="menuitemradio"
                          aria-checked={on}
                          onClick={() => { onChange({ enabled: k !== 'off', type: k === 'off' ? fx.type : k, speed: fx.speed }); setOpen(false) }}
                          className={`relative flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-base transition-colors ${on ? 'text-cream' : 'text-muted hover:bg-cream/5 hover:text-cream'}`}
                      >
                        {on && (
                            <motion.span
                                layoutId="fx-active"
                                className="absolute inset-0 rounded-xl bg-gold/15 ring-1 ring-gold/30"
                                transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                            />
                        )}
                        <Icon icon={ic} className="relative text-xl" />
                        <span className="relative flex-1">{l}</span>
                        {on && <Icon icon="ph:check" className="relative text-lg text-gold" />}
                      </motion.button>
                  )
                })}

                <motion.div variants={item} className="mt-1 border-t border-bronze/40 pt-1">
                  <label className={`grid gap-2.5 px-3.5 pb-2.5 pt-3 text-sm text-muted transition-opacity ${fx.enabled ? '' : 'pointer-events-none opacity-40'}`}>
                <span className="flex items-center justify-between">
                  Tempo
                  <span className="font-medium tabular-nums text-cream">×{fx.speed}</span>
                </span>
                    <input
                        type="range" min={0.25} max={3} step={0.25} value={fx.speed} disabled={!fx.enabled}
                        className="h-1.5 w-full cursor-pointer accent-gold"
                        onChange={(e) => onChange({ enabled: fx.enabled, type: fx.type, speed: Number(e.target.value) })}
                    />
                  </label>
                </motion.div>
              </motion.div>
          )}
        </AnimatePresence>
      </div>
  )
}