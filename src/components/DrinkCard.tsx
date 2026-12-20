import type { Named } from '../content'
import Photo from './ui/Photo'

export default function DrinkCard({ d, onOpen }: { d: Named; onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} aria-label={`${d.name} vergrößern`} className="group/card block w-full cursor-zoom-in text-left">
      <Photo src={d.img} className="aspect-[3/4] rounded-xl border border-bronze/50 hover:border-gold md:rounded-2xl">
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-3 pb-4 pt-10 text-center font-serif text-xl md:text-2xl">{d.name}</span>
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-y-auto bg-black/80 p-4 text-center opacity-0 transition-opacity duration-300 group-focus-visible/card:opacity-100 md:p-6 [@media(hover:hover)]:group-hover/card:opacity-100">
          <span className="font-serif text-2xl text-cream md:text-3xl">{d.name}</span>
          {d.text && <span className="text-base leading-relaxed text-muted">{d.text}</span>}
        </span>
      </Photo>
    </button>
  )
}
