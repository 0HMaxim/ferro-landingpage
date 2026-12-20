import { motion, useReducedMotion, useSpring, useTransform, useVelocity } from 'motion/react'
import { useEffect } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'
import { NAV } from '../lib/sections'

const STEP = 40 // Höhe eines Eintrags in px (entspricht h-10)

// Vertikale Punkt-Navigation am rechten Rand: die Kugel rollt mit dem Scrollen von Abschnitt zu Abschnitt
export default function SideNav() {
    const active = useActiveSection()
    const index = Math.max(0, NAV.findIndex(([id]) => id === active))
    const reduce = useReducedMotion()

    // Feder für die Position der Kugel; aus der Geschwindigkeit entsteht die Dehnung beim Rollen
    const y = useSpring(0, { stiffness: 160, damping: 20, mass: 0.9 })
    const velocity = useVelocity(y)
    const stretch = useTransform(velocity, [-1800, 0, 1800], [1.7, 1, 1.7])
    const squash = useTransform(velocity, [-1800, 0, 1800], [0.7, 1, 0.7])
    const progress = useTransform(y, (v) => Math.max(0, v))

    useEffect(() => {
        if (reduce) y.jump(index * STEP)
        else y.set(index * STEP)
    }, [index, reduce, y])

    return (
        <div className="pointer-events-none fixed inset-y-0 right-4 z-40 hidden items-center xl:flex 2xl:right-8">
            <motion.nav
                aria-label="Abschnitte"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto rounded-full border border-bronze/40 bg-bg/60 px-1.5 py-3 shadow-2xl shadow-black/50 backdrop-blur-md"
            >
                <div className="relative w-8">
                    {/* Schiene und gefüllter Teil bis zur Kugel */}
                    <span aria-hidden className="absolute bottom-5 left-4 top-5 w-px bg-bronze/40" />
                    <motion.span
                        aria-hidden
                        style={{ height: progress }}
                        className="absolute left-4 top-5 w-px bg-gradient-to-b from-gold/10 to-gold shadow-[0_0_8px_rgb(var(--c-gold)/0.6)]"
                    />

                    {/* Kugel */}
                    <motion.span
                        aria-hidden
                        style={{ y, scaleY: stretch, scaleX: squash }}
                        className="absolute left-2 top-3 z-10 h-4 w-4 rounded-full bg-gradient-to-br from-cream to-gold shadow-[0_0_0_4px_rgb(var(--c-gold)/0.12),0_0_18px_rgb(var(--c-gold)/0.75),0_6px_14px_rgb(0_0_0/0.55)]"
                    >
                        {!reduce && (
                            <motion.span
                                className="absolute inset-0 rounded-full border border-gold"
                                animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
                                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                            />
                        )}
                    </motion.span>

                    <ol>
                        {NAV.map(([id, label], i) => (
                            <li key={id}>
                                <a
                                    href={`#${id}`}
                                    aria-label={label}
                                    aria-current={i === index ? 'location' : undefined}
                                    className="group relative flex h-10 w-8 items-center justify-center"
                                >
                  <span
                      className={`h-2 w-2 rounded-full border transition duration-300 group-hover:scale-150 group-focus-visible:scale-150 ${i <= index ? 'border-gold bg-gold/70' : 'border-bronze bg-bg'}`}
                  />
                                    <span className="pointer-events-none absolute right-full mr-3 translate-x-2 whitespace-nowrap rounded-full border border-bronze/50 bg-card/90 px-3.5 py-1.5 text-sm text-cream opacity-0 shadow-lg shadow-black/40 backdrop-blur transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                    {label}
                  </span>
                                </a>
                            </li>
                        ))}
                    </ol>
                </div>
            </motion.nav>
        </div>
    )
}