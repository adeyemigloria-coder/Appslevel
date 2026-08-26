import { motion } from 'framer-motion'
import { easeOut } from '../../lib/motion'

interface AreaChartProps {
  data: number[]
  ghost?: number[]
  height?: number | string
  id?: string
}

function pathFrom(data: number[], w: number, h: number, max: number) {
  return data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w
      const y = h - (v / max) * (h - 6) - 3
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
}

/** Lightweight area/line chart used by the Growth Partner earnings cards. */
export function AreaChart({ data, ghost, height = 120, id = 'area' }: AreaChartProps) {
  const w = 100
  const h = 40
  const max = Math.max(...data, ...(ghost ?? [])) * 1.1
  const line = pathFrom(data, w, h, max)

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="w-full"
      style={{ height }}
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e55cd" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#1e55cd" stopOpacity="0" />
        </linearGradient>
      </defs>
      {ghost && (
        <polyline
          points={pathFrom(ghost, w, h, max)}
          fill="none"
          stroke="#9599ab"
          strokeWidth="1"
          strokeDasharray="2 2"
          vectorEffect="non-scaling-stroke"
          opacity="0.6"
        />
      )}
      <polygon points={`0,${h} ${line} ${w},${h}`} fill={`url(#${id}-fill)`} />
      <motion.polyline
        points={line}
        fill="none"
        stroke="#1e55cd"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 1.4, ease: easeOut }}
      />
    </svg>
  )
}
