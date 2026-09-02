import { motion } from 'framer-motion'
import { SectionHeading } from './ui/SectionHeading'
import { ProcessConnector } from './howitworks/ProcessConnector'
import { fadeUp, stagger, viewportReveal } from '../lib/motion'

interface Step {
  card: string
  title: string
  description: string
}

// Supporting text blocks (HTML) — one per prebuilt card SVG.
const steps: Step[] = [
  {
    card: '/assets/hiw-card-1.svg',
    title: 'Learn the fundamentals',
    description:
      'Start with practical lessons designed to make data concepts simple and easy to understand. Build your foundation at your own pace, without feeling overwhelmed.',
  },
  {
    card: '/assets/hiw-card-2.svg',
    title: 'Practice with real-world scenarios',
    description:
      'Turn what you learn into practical skills through exercises, examples, and real-world problems. Apply each concept as you go and build confidence through practice.',
  },
  {
    card: '/assets/hiw-card-3.svg',
    title: 'Build skills that move you forward',
    description:
      'Track your progress, strengthen your decision-making skills, and put your knowledge to work. By the end, you’ll have the confidence to use data effectively in real-world situations.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="How It Works"
          title="A smarter way to learn and build analytics experience"
          description="Everything flows through one connected learning experience — build foundational skills, specialize in an industry, and turn what you learn into practical experience."
        />

        {/* Process frame: connector sits behind the card grid and flows through the steps. */}
        <div className="relative mt-16">
          {/* Connector (base grey + animated blue) — desktop only, behind the cards.
              Width is 2/3 of the frame so its three low points align with the card centres. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden lg:block"
          >
            <ProcessConnector className="mx-auto block h-auto w-2/3" />
          </div>

          {/* Cards (prebuilt SVG assets) + supporting text, one column each. */}
          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewportReveal}
            className="relative z-10 grid grid-cols-1 gap-x-6 gap-y-12 lg:grid-cols-3 lg:pt-10"
          >
            {steps.map((step) => (
              <motion.div key={step.title} variants={fadeUp} className="flex flex-col">
                <img
                  src={step.card}
                  alt={`${step.title} — step illustration`}
                  className="h-auto w-full"
                  loading="lazy"
                />
                <div className="mt-9">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground md:text-2xl lg:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted md:mt-4 md:max-w-xl md:text-base lg:mt-3 lg:max-w-sm lg:text-sm">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
