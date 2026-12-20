import { useEffect, useState } from 'react'
import { NAV } from '../lib/sections'

// Id des Abschnitts, der gerade in der Bildschirmmitte liegt
export function useActiveSection(): string {
    const [active, setActive] = useState<string>(NAV[0][0])
    useEffect(() => {
        const io = new IntersectionObserver(
            (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: '-45% 0px -50% 0px' },
        )
        NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
        return () => io.disconnect()
    }, [])
    return active
}