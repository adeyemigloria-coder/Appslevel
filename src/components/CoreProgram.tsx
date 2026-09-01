import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'
import { Button } from './Button'
import { RadialGauge } from './ui/RadialGauge'
import { Reveal } from './ui/Reveal'
import { learningRoutes } from '../lib/links'
import { fadeUp } from '../lib/motion'

const outcomes = [
  'Turn real questions into measurable data',
  'Understand the full user journey behind the numbers',
  'Practice in guided Decision Room challenges',
]

const legend = [
  { label: 'Question framing', color: '#1e55cd' },
  { label: 'Metrics & measures', color: '#1e55cd' },
  { label: 'User journey', color: '#0b0c2b' },
  { label: 'The decision', color: '#1e55cd' },
]

// Real Framer photography pulled from the AppsLevel project.
const PHOTO = '/assets/core-program.jpg'

export function CoreProgram() {
  return (
    <section id="core-program" className="py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left */}
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              align="left"
              eyebrow="Core Program"
              title={
                <>
                  Decision Making
                  <br /> with Data
                </>
              }
              description="The core course of the Appslevel program designed to teach how organizations analyze information, uncover insights, and make smarter decisions."
            />

            <motion.ul
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.3 }}
              variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
              className="mt-8"
            >
              {outcomes.map((o) => (
                <motion.li
                  key={o}
                  variants={fadeUp}
                  className="flex items-center gap-3 border-b border-border py-4 last:border-0"
                >
                  <Check className="h-5 w-5 shrink-0 text-foreground" strokeWidth={2.5} />
                  <span className="text-md font-medium text-foreground">{o}</span>
                </motion.li>
              ))}
            </motion.ul>

            <div className="mt-8">
              <Button href={learningRoutes.signUp} size="lg" fullWidthMobile newTab>
                Explore Starter Lessons
              </Button>
            </div>
          </div>

          {/* Right bento */}
          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-4">
                <img
                  src={PHOTO}
                  alt="Analysts discussing data and making decisions together"
                  className="h-56 w-full rounded-xl object-cover sm:h-64"
                  loading="lazy"
                />
                <div className="rounded-xl border border-border bg-surface/50 p-6">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    From a real question to a decision you can defend.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Every module ends the same way: with decisions backed by the numbers, not a
                    hunch.
                  </p>
                </div>
              </div>

              {/* Skills overview gauge */}
              <div className="rounded-xl border border-border bg-white p-6 shadow-card sm:mt-10">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-foreground">Skills overview</p>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted">
                    ↗
                  </span>
                </div>
                <div className="mt-4 flex justify-center">
                  <RadialGauge value={78} label="Decision accuracy" />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2">
                  {legend.map((l) => (
                    <div key={l.label} className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 shrink-0 rounded-sm"
                        style={{ backgroundColor: l.color }}
                      />
                      <span className="text-xs text-muted">{l.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
