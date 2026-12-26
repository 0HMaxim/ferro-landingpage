import { Icon } from '@iconify/react'

export default function AdminButton() {
    return (
        <a
            href="#/admin"
            className="group fixed bottom-5 left-5 z-40 flex items-center rounded-full bg-gold p-4 text-deep shadow-lg transition-transform hover:scale-105"
            aria-label="Zum Admin-Bereich"
        >
            <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-gold opacity-60 motion-reduce:hidden" />
            <Icon icon="ph:gear-six" className="relative text-2xl transition-transform group-hover:rotate-90" />
            <span className="relative max-w-0 overflow-hidden whitespace-nowrap font-medium transition-all duration-300 group-hover:ml-2 group-hover:max-w-24 group-focus-visible:ml-2 group-focus-visible:max-w-24">
        Admin
      </span>
        </a>
    )
}