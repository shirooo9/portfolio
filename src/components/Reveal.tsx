import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  className: string
  distance?: number
}

export default function Reveal({ children, className, distance = 12 }: RevealProps) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className={`scroll-reveal ${className}`}
      initial={reducedMotion ? false : { opacity: 0, transform: `translateY(${distance}px)` }}
      whileInView={{ opacity: 1, transform: 'none' }}
      viewport={{ once: true }}
      transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
