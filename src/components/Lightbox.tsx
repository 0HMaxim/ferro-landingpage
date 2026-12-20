import { AnimatePresence, motion } from 'motion/react'
import { Icon } from '@iconify/react'
import { useEffect, useState } from 'react'
import type { Media } from '../content'

const lbVariants = {
  enter: (d: number) => ({ opacity: 0, x: d * 60 }),
  center: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: -d * 60 }),
}

export default function Lightbox({ items, index, onClose, onIndex }: { items: Media[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const [dir, setDir] = useState(1)
  const go = (d: number) => { setDir(d); onIndex((index + d + items.length) % items.length) }
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  })
  const m = items[index]
  const arrow = 'absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/40 p-2 text-3xl text-cream hover:bg-black/70 md:p-3'
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/90 p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      role="dialog" aria-modal="true" aria-label="Galerie" onClick={onClose}
    >
      <button autoFocus className="absolute right-3 top-3 z-10 p-2 text-3xl" aria-label="Schließen" onClick={onClose}><Icon icon="ph:x" /></button>
      <span className="absolute left-4 top-5 text-sm text-muted">{index + 1} / {items.length}</span>
      {items.length > 1 && (
        <>
          <button className={`${arrow} left-2 md:left-6`} aria-label="Zurück" onClick={(e) => { e.stopPropagation(); go(-1) }}><Icon icon="ph:caret-left" /></button>
          <button className={`${arrow} right-2 md:right-6`} aria-label="Weiter" onClick={(e) => { e.stopPropagation(); go(1) }}><Icon icon="ph:caret-right" /></button>
        </>
      )}
      <AnimatePresence mode="wait" custom={dir}>
        <motion.div
          key={m.id} custom={dir} variants={lbVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }}
          drag={m.type === 'video' ? false : 'x'} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.4}
          onDragEnd={(_, info) => { if (info.offset.x < -80) go(1); else if (info.offset.x > 80) go(-1) }}
          onClick={(e) => e.stopPropagation()} className="flex max-h-full max-w-full flex-col items-center"
        >
          {m.type === 'video' ? (
            <video src={m.src} controls autoPlay playsInline className="max-h-[78vh] max-w-full rounded-lg" />
          ) : m.src ? (
            <img src={m.src} alt={m.alt} draggable={false} className="max-h-[78vh] max-w-full rounded-lg object-contain" />
          ) : (
            <div className="grid h-[55vh] w-[80vw] max-w-3xl place-items-center rounded-lg bg-gradient-to-br from-ph1 to-ph2 text-muted">Platzhalter – Foto im Admin hochladen</div>
          )}
          {m.alt && <p className="mt-3 text-center text-sm text-muted">{m.alt}</p>}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
