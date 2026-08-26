import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface CountUpProps {
  /** Final numeric value to count to. */
  value: number
  /** Text before the number, e.g. "$". */
  prefix?: string
  /** Text after the number, e.g. "k+", "%". */
  suffix?: string
  duration?: number
  className?: string
  decimals?: number
}

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function CountUp({
  value,
  prefix = '',
  suffix = '',
  duration = 1.6,
  className,
  decimals = 0,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: false, amount: 0.6 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    // Reset when out of view so re-entering the viewport counts up fresh.
    if (!inView) {
      setDisplay(0)
      return
    }

    if (prefersReducedMotion()) {
      setDisplay(value)
      return
    }

    let raf = 0
    const start = performance.now()
    const durationMs = duration * 1000

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1)
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      setDisplay(value * eased)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString('en-US')

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
