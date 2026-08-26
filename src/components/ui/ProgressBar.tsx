import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'

interface ProgressBarProps {
  value: number
  className?: string
  trackClassName?: string
  barClassName?: string
  color?: 'accent' | 'success' | 'foreground'
  delay?: number
}

const colorMap = {
  accent: 'bg-accent',
  success: 'bg-success',
  foreground: 'bg-foreground',
}

export function ProgressBar({
  value,
  className,
  trackClassName,
  barClassName,
  color = 'foreground',
  delay = 0.1,
}: ProgressBarProps) {
  return (
    <div
      className={cn('h-2 w-full overflow-hidden rounded-full bg-surface-2', trackClassName, className)}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className={cn('h-full rounded-full', colorMap[color], barClassName)}
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay }}
      />
    </div>
  )
}
