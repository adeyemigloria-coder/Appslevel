import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeUp, stagger, viewportReveal } from '../../lib/motion'
import { cn } from '../../lib/cn'
import { Eyebrow } from './Eyebrow'

interface SectionHeadingProps {
  eyebrow?: string
  eyebrowIcon?: boolean
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  onDark?: boolean
  className?: string
  maxWidth?: string
  /** Max-width utility for the description (centered layouts). */
  descriptionMaxWidth?: string
  /** Heading level to render. Defaults to h2; use h1 for a page's main title. */
  as?: 'h1' | 'h2'
}

export function SectionHeading({
  eyebrow,
  eyebrowIcon = false,
  title,
  description,
  align = 'center',
  onDark = false,
  className,
  maxWidth = 'max-w-2xl',
  descriptionMaxWidth = 'max-w-xl',
  as = 'h2',
}: SectionHeadingProps) {
  const Heading = as === 'h1' ? motion.h1 : motion.h2
  return (
    <motion.div
      variants={stagger(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={viewportReveal}
      className={cn(
        align === 'center' ? 'mx-auto flex flex-col items-center text-center' : 'text-left',
        align === 'center' && maxWidth,
        className,
      )}
    >
      {eyebrow && (
        <motion.div variants={fadeUp} className="mb-5">
          <Eyebrow onDark={onDark} icon={eyebrowIcon}>
            {eyebrow}
          </Eyebrow>
        </motion.div>
      )}
      <Heading
        variants={fadeUp}
        className={cn(
          'text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-[42px]',
          onDark ? 'text-white' : 'text-foreground',
        )}
      >
        {title}
      </Heading>
      {description && (
        <motion.p
          variants={fadeUp}
          className={cn(
            'mt-4 text-md sm:text-lg',
            onDark ? 'text-white/70' : 'text-muted',
            align === 'center' && cn('mx-auto', descriptionMaxWidth),
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}

/** Blue accent word for use inside headings. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-accent">{children}</span>
}
