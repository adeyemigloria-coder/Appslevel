import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { fadeUp } from '../lib/motion'

export interface Industry {
  title: string
  description: string
  icon: LucideIcon
}

export function IndustryCard({ title, description, icon: Icon }: Industry) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      className="flex h-[296px] w-full max-w-[496px] flex-col rounded-xl bg-[#191A1C]/20 p-8 transition-colors duration-200 hover:bg-[#191A1C]/30"
    >
      <Icon className="icon-line-flow h-[62px] w-[62px] text-white" strokeWidth={1.5} />
      <div className="mt-auto">
        <h3 className="text-[20px] font-medium tracking-tight text-white">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/65">{description}</p>
      </div>
    </motion.div>
  )
}
