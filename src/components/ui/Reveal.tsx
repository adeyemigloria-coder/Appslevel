import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeUp, viewportReveal } from '../../lib/motion'
import type { Variants } from 'framer-motion'

interface RevealProps {
  children: ReactNode
  className?: string
  variants?: Variants
  delay?: number
  as?: 'div' | 'section' | 'li' | 'header'
}

export function Reveal({ children, className, variants = fadeUp, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={viewportReveal}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </motion.div>
  )
}
