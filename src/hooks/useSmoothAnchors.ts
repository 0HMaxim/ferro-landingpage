import { useEffect } from 'react'
import { scrollToEl, stopScroll } from '../lib/scroll'

// Плавный скролл по якорным ссылкам (#section). Ссылки вида #/admin не трогаем.
export function useSmoothAnchors() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      const id = a?.getAttribute('href')?.slice(1)
      if (!id || id.startsWith('/')) return
      const el = document.getElementById(id)
      if (!el) return
      e.preventDefault()
      scrollToEl(el)
    }
    document.addEventListener('click', onClick)
    addEventListener('wheel', stopScroll, { passive: true })
    addEventListener('touchstart', stopScroll, { passive: true })
    return () => {
      document.removeEventListener('click', onClick)
      removeEventListener('wheel', stopScroll)
      removeEventListener('touchstart', stopScroll)
    }
  }, [])
}
