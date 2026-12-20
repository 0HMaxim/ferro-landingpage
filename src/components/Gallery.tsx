import { AnimatePresence } from 'motion/react'
import { Icon } from '@iconify/react'
import { useState } from 'react'
import type { Media } from '../content'
import Lightbox from './Lightbox'
import Photo from './ui/Photo'
import Reveal from './ui/Reveal'

export default function Gallery({ media }: { media: Media[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const [all, setAll] = useState(false)
  const shown = all ? media : media.slice(0, 8)
  return (
    <>
      <div className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4">
        {shown.map((m, i) => (
          <Reveal key={m.id} className={`h-full ${i % 5 === 0 ? 'md:col-span-2' : ''}`}>
            <button className="block h-full w-full" onClick={() => setOpen(i)} aria-label={`${m.alt || (m.type === 'video' ? 'Video' : 'Foto')} vergrößern`}>
              <Photo src={m.type === 'image' ? m.src : undefined} className="h-full rounded-lg border border-bronze/40 hover:border-gold">
                {m.type === 'video' && (
                  <>
                    <video src={m.src} muted playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
                    <span className="absolute inset-0 grid place-items-center bg-black/30"><Icon icon="ph:play-circle" className="text-5xl text-cream" /></span>
                  </>
                )}
              </Photo>
            </button>
          </Reveal>
        ))}
      </div>
      {!all && media.length > 8 && (
        <div className="mt-8 text-center"><button className="btn btn-ghost" onClick={() => setAll(true)}>Alle {media.length} ansehen</button></div>
      )}
      <AnimatePresence>
        {open !== null && <Lightbox items={media} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
      </AnimatePresence>
    </>
  )
}
