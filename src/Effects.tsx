import { useEffect, useRef } from 'react'
import type { Effects as Fx } from './content'

type P = { x: number; y: number; r: number; v: number; ph: number; a: number; rot: number; vr: number; c: string }

const rnd = (a: number, b: number) => a + Math.random() * (b - a)

// Festliche Animation über der ganzen Seite. Klicks gehen durch (pointer-events-none).
export default function Effects({ fx }: { fx: Fx & { speed?: number } }) {
    const ref = useRef<HTMLCanvasElement>(null)
    // Tempo liegt in einer Ref: Änderung startet die Animation nicht neu
    const speed = useRef(1)
    speed.current = fx.speed ?? 1

    useEffect(() => {
        if (!fx.enabled || matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const cv = ref.current
        const ctx = cv?.getContext('2d')
        if (!cv || !ctx) return

        const type = fx.type
        const css = getComputedStyle(document.documentElement)
        const col = (n: string) => `rgb(${css.getPropertyValue(`--c-${n}`).trim()})`
        const palette = [col('gold'), col('cream'), col('line'), col('muted')]
        const sparkle = col('gold')
        const flake = col('cream')
        let w = 0
        let h = 0
        let raf = 0
        let last = performance.now()
        const ps: P[] = []

        const spawn = (initial: boolean): P => ({
            x: rnd(0, w),
            y: initial ? rnd(0, h) : type === 'gold' ? h + 10 : -10,
            r: type === 'snow' ? rnd(1, 3.5) : type === 'gold' ? rnd(0.8, 2.6) : rnd(3, 6),
            v: type === 'snow' ? rnd(0.5, 1.6) : type === 'gold' ? rnd(0.4, 1.2) : rnd(1, 2.4),
            ph: rnd(0, 6.28),
            a: rnd(0.4, 0.95),
            rot: rnd(0, 6.28),
            vr: rnd(-0.08, 0.08),
            c: palette[Math.floor(Math.random() * palette.length)],
        })

        const resize = () => {
            const dpr = Math.min(devicePixelRatio || 1, 2)
            w = innerWidth
            h = innerHeight
            cv.width = w * dpr
            cv.height = h * dpr
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            const n = Math.round((Math.min(w, 1400) / 1400) * 70 * fx.density) + 12
            while (ps.length < n) ps.push(spawn(true))
            ps.length = Math.min(ps.length, n)
        }
        resize()

        const loop = (now: number) => {
            const dt = (Math.min(50, now - last) / 16.7) * speed.current
            last = now
            ctx.clearRect(0, 0, w, h)
            for (const p of ps) {
                p.ph += 0.02 * dt
                p.rot += p.vr * dt
                if (type === 'gold') {
                    p.y -= p.v * dt
                    p.x += Math.sin(p.ph) * 0.3 * dt
                } else {
                    p.y += p.v * dt
                    p.x += Math.sin(p.ph) * (type === 'snow' ? 0.5 : 0.8) * dt
                }
                if (type === 'gold' ? p.y < -10 : p.y > h + 10) Object.assign(p, spawn(false))

                if (type === 'confetti') {
                    ctx.save()
                    ctx.translate(p.x, p.y)
                    ctx.rotate(p.rot)
                    ctx.globalAlpha = p.a
                    ctx.fillStyle = p.c
                    ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r)
                    ctx.restore()
                } else {
                    const twinkle = type === 'gold' ? 0.55 + 0.45 * Math.sin(p.ph * 3) : 1
                    ctx.globalAlpha = p.a * twinkle
                    ctx.fillStyle = type === 'gold' ? sparkle : flake
                    ctx.beginPath()
                    ctx.arc(p.x, p.y, p.r, 0, 6.283)
                    ctx.fill()
                }
            }
            raf = requestAnimationFrame(loop)
        }
        raf = requestAnimationFrame(loop)
        addEventListener('resize', resize)

        return () => {
            cancelAnimationFrame(raf)
            removeEventListener('resize', resize)
            ctx.clearRect(0, 0, w, h)
        }
    }, [fx.enabled, fx.type, fx.density])

    if (!fx.enabled) return null
    return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[55] h-full w-full" />
}