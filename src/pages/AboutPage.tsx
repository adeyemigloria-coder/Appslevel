import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Lightbulb, Settings, Handshake, BarChart3, Rocket } from 'lucide-react'
import { Accent } from '../components/ui/SectionHeading'
import { Eyebrow } from '../components/ui/Eyebrow'
import { fadeUp, stagger, viewportReveal } from '../lib/motion'

// First three cards fill the top row; the fourth sits beside the team photo.
const values = [
  {
    icon: Lightbulb,
    title: 'Clear thoughts Over Complexity',
    description:
      'We believe data is a tool for clarity. Make complex data easy to understand so anyone can make confident decisions.',
  },
  {
    icon: Settings,
    title: 'Learning Before Optimization',
    description:
      'Great outcomes start with understanding. We focus on teaching people how to think with data before asking them to act on it.',
  },
  {
    icon: Handshake,
    title: 'Practical Analytics, Not Theory',
    description:
      'We teach real-world problem-solving with real data, so what you learn translates directly into results.',
  },
  {
    icon: BarChart3,
    title: 'Human-Centred AI',
    description:
      'AI should support human judgment, not replace it. Our tools are designed to guide, explain, and reinforce understanding, not obscure it.',
  },
]

export function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <main>
      {/* Hero: heading + intro, then image (left) with Mission / Vision cards (right). */}
      <section className="pt-32 sm:pt-40 lg:pt-44">
        <div className="container-page">
          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            animate="show"
            className="mx-auto max-w-3xl text-center"
          >
            <motion.h1
              variants={fadeUp}
              className="text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground sm:text-[52px]"
            >
              Redefining How People Learn and Use Data
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mx-auto mt-6 max-w-2xl text-md text-muted sm:text-lg"
            >
              As a consulting firm, we have helped teams and marketers turn data into information
              that drives real decisions. Now, AppsLevel has evolved into a platform that makes
              analysis simple, accessible, and actionable.
            </motion.p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportReveal}
            className="mt-12 grid gap-4 sm:mt-16 lg:grid-cols-[1.55fr_1fr] lg:gap-5"
          >
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/assets/about-hero.jpg"
                alt="An AppsLevel learner working with data in a café"
                width={1800}
                height={1200}
                className="h-full min-h-[320px] w-full object-cover"
                loading="eager"
              />
            </div>

            <div className="grid grid-rows-2 gap-4 lg:gap-5">
              <div className="flex min-h-[220px] flex-col justify-between rounded-2xl border border-border bg-white p-8">
                <h2 className="text-[26px] font-semibold tracking-tight text-foreground sm:text-[28px]">
                  Our Mission
                </h2>
                <p className="mt-8 text-md leading-relaxed text-muted">
                  Our mission is to help people understand how organizations use data to make better
                  decisions.
                </p>
              </div>
              <div className="flex min-h-[220px] flex-col justify-between rounded-2xl bg-gradient-to-br from-accent to-[#6d7ee6] p-8">
                <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[28px]">
                  Our Vision
                </h2>
                <p className="mt-8 text-md leading-relaxed text-white/85">
                  Our vision is a world where anyone can learn to think with data and solve real
                  business problems.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* We noticed a pattern */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-page grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportReveal}
            className="text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground sm:text-[38px]"
          >
            We noticed a pattern that <Accent>needed fixing</Accent>
          </motion.h2>
          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportReveal}
            className="space-y-5 text-md leading-relaxed text-muted"
          >
            <motion.p variants={fadeUp}>
              Teams had data but struggled to connect it to business impact. Professionals wanted to
              grow, but lacked practical, guided training.
            </motion.p>
            <motion.p variants={fadeUp}>
              AppsLevel was built to close that gap — bridging analytics and education through a
              unified platform that teaches real-world problem-solving while enabling smarter,
              data-informed decisions.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Core Values — bento grid: three cards, then a card beside the team photo. */}
      <section className="bg-[#f6f7f9] py-20 sm:py-24 lg:py-28">
        <div className="container-page">
          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportReveal}
            className="mx-auto flex max-w-2xl flex-col items-center text-center"
          >
            <motion.div variants={fadeUp} className="mb-5">
              <Eyebrow icon iconComponent={Rocket}>
                Core Values
              </Eyebrow>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground sm:text-[42px]"
            >
              What we stand for
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 max-w-xl text-md text-muted sm:text-lg">
              At the heart of AppsLevel is a commitment to simplicity, trust, and growth. Every
              feature we build reflects the principles that drive meaningful progress for modern
              teams.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportReveal}
            className="mt-14 grid gap-5 lg:grid-cols-3"
          >
            {/* Row 1: three value cards */}
            {values.slice(0, 3).map((v) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                className="rounded-2xl bg-white p-8 shadow-card"
              >
                <span className="flex h-[68px] w-[68px] items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <v.icon className="icon-line-flow h-8 w-8" strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{v.description}</p>
              </motion.div>
            ))}

            {/* Row 2: fourth card (text pinned to the bottom) beside the team photo */}
            <motion.div
              variants={fadeUp}
              className="flex min-h-[360px] flex-col rounded-2xl bg-white p-8 shadow-card"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <BarChart3 className="icon-line-flow h-8 w-8" strokeWidth={1.75} />
              </span>
              <div className="mt-auto">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {values[3].title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{values[3].description}</p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="overflow-hidden rounded-2xl lg:col-span-2"
            >
              <img
                src="/assets/about-team.png"
                alt="The AppsLevel team celebrating together"
                width={791}
                height={393}
                className="h-full min-h-[280px] w-full object-cover"
                loading="lazy"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
