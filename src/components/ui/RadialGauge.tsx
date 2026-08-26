import { motion } from 'framer-motion'

interface RadialGaugeProps {
  value: number
  label: string
  ticks?: number
  size?: number
}

/** Circular tick gauge (like the reference "Skills overview" dial). */
export function RadialGauge({ value, label, ticks = 60, size = 200 }: RadialGaugeProps) {
  const cx = size / 2
  const cy = size / 2
  const rOuter = size / 2 - 4
  const rInner = rOuter - 16
  const active = Math.round((value / 100) * ticks)

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {Array.from({ length: ticks }).map((_, i) => {
          const angle = (i / ticks) * 2 * Math.PI - Math.PI / 2
          const x1 = cx + rInner * Math.cos(angle)
          const y1 = cy + rInner * Math.sin(angle)
          const x2 = cx + rOuter * Math.cos(angle)
          const y2 = cy + rOuter * Math.sin(angle)
          const on = i < active
          return (
            <motion.line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={on ? '#1e55cd' : '#e1e5f0'}
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false, amount: 0.6 }}
              transition={{ delay: on ? i * 0.012 : 0, duration: 0.2 }}
            />
          )
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-semibold tracking-tight text-foreground">{value}%</span>
        <span className="text-xs text-muted">{label}</span>
      </div>
    </div>
  )
}
