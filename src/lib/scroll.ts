import { animate } from 'motion/react'

let scrollAnim: { stop: () => void } | undefined

export const stopScroll = () => scrollAnim?.stop()

export function scrollToEl(el: HTMLElement) {
  const offset = document.querySelector('header')?.getBoundingClientRect().height ?? 80
  const target = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  scrollAnim?.stop()
  scrollAnim = animate(window.scrollY, target, {
    duration: reduce ? 0 : 0.9,
    ease: [0.65, 0, 0.35, 1],
    onUpdate: (v) => window.scrollTo({ top: v, behavior: 'instant' }),
  })
}
