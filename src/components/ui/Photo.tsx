import type { ReactNode } from 'react'

// Foto mit Farbverlauf als Fallback
export default function Photo({ src, className = '', grad = 'from-ph1 to-ph2', children }: { src?: string; className?: string; grad?: string; children?: ReactNode }) {
  return (
    <div className={`group relative overflow-hidden bg-gradient-to-br ${grad} ${className}`}>
      {src && <img src={src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />}
      {children}
    </div>
  )
}
