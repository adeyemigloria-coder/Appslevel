import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Gamepad2, ShoppingCart, CreditCard, Landmark, Trophy } from 'lucide-react'
import { Button } from '../components/Button'
import { fadeUp, stagger } from '../lib/motion'
import { cn } from '../lib/cn'

const paths = [
  {
    tone: 'accent' as const,
    label: 'For App Builders',
    title: 'I Build Digital Products',
    description:
      'For teams building apps, games and digital platforms who need clarity across acquisition, retention and monetization.',
    cta: 'Explore the Platform',
    href: '/platform',
  },
  {
    tone: 'neutral' as const,
    label: 'For Data Learners',
    title: 'I Want to Think in Data',
    description:
      'For students and professionals who want to understand how data is used to make decisions in real companies.',
    cta: 'Explore Learning',
    href: '/learning',
  },
]

const industries = [
  { label: 'Gaming', icon: Gamepad2 },
  { label: 'E-commerce', icon: ShoppingCart },
  { label: 'Fintech', icon: CreditCard },
  { label: 'Banking', icon: Landmark },
  { label: 'Sports', icon: Trophy },
]

export function HomePage() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <main>
      <div className="mx-auto w-[calc(100%-2rem)] max-w-[1376px] overflow-hidden rounded-b-[24px] bg-gradient-to-b from-white to-[#F4F7FF] sm:w-[calc(100%-3rem)]">
        <section className="pt-32 sm:pt-40 lg:pt-44">
          <div className="container-page">
          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            animate="show"
            className="mx-auto flex max-w-3xl flex-col items-center text-center"
          >
            <motion.h1
              variants={fadeUp}
              className="text-[60px] font-medium leading-[1.05] tracking-[-0.03em] text-foreground"
            >
              Understand. Engage.
              <br />
              Decide Better with Data
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mx-auto mt-6 max-w-xl text-md text-muted sm:text-lg"
            >
              AppsLevel helps people learn how to think with data whether you're building products
              or building skills.
            </motion.p>
          </motion.div>

          {/* Audience-split cards — stacked full-width horizontal rectangles */}
          <motion.div
            variants={stagger(0.12, 0.15)}
            initial="hidden"
            animate="show"
            className="mx-auto mt-14 flex max-w-[720px] flex-col gap-4 sm:mt-16"
          >
            {paths.map((p) => {
              const accent = p.tone === 'accent'
              return (
                <motion.div
                  key={p.title}
                  variants={fadeUp}
                  className={cn(
                    'flex w-full flex-col gap-6 rounded-[12px] p-7 sm:flex-row sm:items-center sm:justify-between sm:gap-8',
                    accent
                      ? 'bg-[#1E54CD] shadow-[0_24px_50px_-16px_rgba(30,84,205,0.5)]'
                      : 'border border-border bg-white shadow-[0_24px_50px_-28px_rgba(11,12,43,0.18)]',
                  )}
                >
                  <div className="min-w-0 sm:flex-1">
                    <span
                      className={cn(
                        'inline-flex w-fit items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em]',
                        accent ? 'bg-white/15 text-white/90' : 'bg-accent-soft text-accent',
                      )}
                    >
                      {p.label}
                    </span>
                    <h2
                      className={cn(
                        'mt-5 text-[22px] font-semibold leading-tight tracking-tight',
                        accent ? 'text-white' : 'text-foreground',
                      )}
                    >
                      {p.title}
                    </h2>
                    <p
                      className={cn(
                        'mt-3 text-sm leading-relaxed',
                        accent ? 'text-white/75' : 'text-muted',
                      )}
                    >
                      {p.description}
                    </p>
                  </div>
                  <Button
                    href={p.href}
                    variant={accent ? 'glass' : 'primary'}
                    size="lg"
                    className="w-full shrink-0 sm:w-auto"
                  >
                    {p.cta}
                  </Button>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Industry strip */}
          <motion.div
            variants={stagger(0.06, 0.3)}
            initial="hidden"
            animate="show"
            className="mx-auto mt-16 flex max-w-3xl flex-col items-center pb-24 text-center sm:mt-20 sm:pb-28"
          >
            <motion.p variants={fadeUp} className="text-md text-muted">
              Built by analytics leaders with experience in large-scale digital products
            </motion.p>
            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap justify-center gap-3">
              {industries.map((ind) => (
                <span
                  key={ind.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground"
                >
                  <ind.icon className="h-4 w-4 text-muted-2" strokeWidth={1.75} />
                  {ind.label}
                </span>
              ))}
            </motion.div>
          </motion.div>
          </div>
        </section>
      </div>
    </main>
  )
}
