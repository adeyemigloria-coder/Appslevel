import { motion } from 'framer-motion'
import { SectionHeading } from './ui/SectionHeading'
import { fadeUp, stagger, viewportReveal } from '../lib/motion'

const steps = [
  {
    n: 1,
    title: 'Understand the problem',
    description: 'Define what is happening and the outcome that needs to improve.',
  },
  {
    n: 2,
    title: 'Map the journey',
    description: 'See the stages people move through from beginning to outcome.',
  },
  {
    n: 3,
    title: 'Identify the touchpoint',
    description: 'Find the moment in the journey where the problem may begin.',
  },
  {
    n: 4,
    title: 'Ask the right questions',
    description: 'Turn the problem into questions that data can answer.',
  },
  {
    n: 5,
    title: 'Analyze the data',
    description: 'Use the relevant metrics and attributes to uncover the pattern.',
  },
  {
    n: 6,
    title: 'Recommend a decision',
    description: 'Use the evidence to recommend an action and measure its impact.',
  },
]

export function DecisionFramework() {
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="The AppsLevel Decision-Making Framework"
          title="A clearer way to solve problems with data"
          description="Learn what to investigate, how to analyze it, and how to turn what you discover into a better decision."
        />

        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportReveal}
          className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3"
        >
          {steps.map((s) => (
            <motion.div
              key={s.n}
              variants={fadeUp}
              className="rounded-[10px] border border-[#EEEEEE] bg-gradient-to-b from-white to-[#FBFBFC] p-7"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-accent-soft text-lg font-semibold text-accent">
                {s.n}
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
