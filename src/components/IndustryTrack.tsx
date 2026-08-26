import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { Gamepad2, Landmark, HeartPulse, ShoppingCart, Trophy, Smartphone } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'
import { IndustryCard } from './IndustryCard'
import type { Industry } from './IndustryCard'
import { stagger, viewportReveal } from '../lib/motion'

const industries: Industry[] = [
  {
    title: 'Gaming Analytics',
    description:
      'Understand player behaviour, track retention, and uncover opportunities to improve engagement and revenue.',
    icon: Gamepad2,
  },
  {
    title: 'Fintech Analytics',
    description:
      'Analyse customer behaviour, monitor performance, and uncover insights that drive growth and reduce risk.',
    icon: Landmark,
  },
  {
    title: 'Healthcare Analytics',
    description:
      'Discover trends, understand patient behaviour, and use data to improve decisions across healthcare operations.',
    icon: HeartPulse,
  },
  {
    title: 'E-commerce Analytics',
    description:
      'Track customer journeys, uncover buying patterns, and optimise your funnel to increase conversions and revenue.',
    icon: ShoppingCart,
  },
  {
    title: 'Sport Analytics',
    description:
      'Analyse player and team performance, identify patterns, and make data-driven decisions that improve results.',
    icon: Trophy,
  },
  {
    title: 'Mobile App Analytics',
    description:
      'Track engagement, retention, and conversion to uncover opportunities that improve the product and drive growth.',
    icon: Smartphone,
  },
]

export function IndustryTrack() {
  const sectionRef = useRef<HTMLElement>(null)

  // Same scroll transform as the hero image: the blue frame scales 0.8 -> 1 as
  // the section scrolls into view, smoothed with the Framer spring physics.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  })
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [0.8, 1]), {
    stiffness: 400,
    damping: 100,
    mass: 1,
  })

  return (
    <section ref={sectionRef} className="py-6 sm:py-10">
      <div className="container-page">
        <motion.div
          style={{ scale }}
          className="relative overflow-hidden rounded-xl bg-accent px-6 py-20 sm:px-12 sm:py-24"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                'radial-gradient(80% 60% at 50% 0%, rgba(255,255,255,0.14), transparent 60%)',
            }}
          />
          {/* Real film-grain image used as the grain mask over the flat blue. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-80 mix-blend-overlay"
            style={{
              backgroundImage: 'url(/assets/grain-texture.png)',
              backgroundSize: 'cover',
            }}
          />
          <div className="relative">
            <SectionHeading
              onDark
              eyebrow="Industry Track"
              title={
                <>
                  Apply core program to
                  <br /> Real Industries
                </>
              }
              description="The Industry Track builds on the Core Program, helping you apply your analytic skills to real-world challenges across industries."
            />

            <motion.div
              variants={stagger(0.08)}
              initial="hidden"
              whileInView="show"
              viewport={viewportReveal}
              className="mt-14 grid justify-items-center gap-x-[15px] gap-y-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {industries.map((i) => (
                <IndustryCard key={i.title} {...i} />
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
