import { motion, type HTMLMotionProps } from 'motion/react'

// Runder Icon-Button für die Navigation (Effekt-Menü, Design-Wechsel)
export default function IconButton({ active = false, className = '', ...props }: HTMLMotionProps<'button'> & { active?: boolean }) {
    return (
        <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className={`grid h-10 w-10 flex-none place-items-center rounded-full border text-xl text-cream transition-colors hover:border-gold md:h-11 md:w-11 md:text-2xl ${active ? 'border-gold' : 'border-bronze'} ${className}`}
            {...props}
        />
    )
}