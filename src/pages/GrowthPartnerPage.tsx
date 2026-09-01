import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Copy } from 'lucide-react'
import { SectionHeading, Accent } from '../components/ui/SectionHeading'
import { Eyebrow } from '../components/ui/Eyebrow'
import { Button } from '../components/Button'
import { FAQ } from '../components/FAQ'
import { learningRoutes } from '../lib/links'
import { stagger, viewportReveal } from '../lib/motion'

// Platform-style scroll-in: springs up from 150px with the given physics.
const springUp = {
  hidden: { opacity: 0, y: 150 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 320, damping: 70, mass: 1, delay: 0.15 },
  },
}

const dashboardStats = [
  { label: 'Invited', value: '428' },
  { label: 'Signed Up', value: '156' },
  { label: 'Active Learners', value: '112' },
  { label: 'Earnings', value: '$560' },
]

const steps = [
  {
    n: '01',
    title: 'Register to Become a Growth Partner',
    description: 'Choose Individual/Student or Organization to apply. Get your unique Growth ID.',
  },
  {
    n: '02',
    title: 'Share Your Unique Growth ID',
    description:
      'Share your unique Growth ID with friends, classmates, colleagues, or your community.',
  },
  {
    n: '03',
    title: 'Earn 20% on every active subscription',
    description:
      'Earn 20% recurring commission on every active subscription through your Growth ID.',
  },
  {
    n: '04',
    title: 'Track Your Earnings & Get Paid',
    description:
      'Track referrals, earnings, and payouts in your dashboard. Get paid after each billing cycle.',
  },
]

const gpFaqs = [
  {
    q: 'How much can I earn as a Growth Partner?',
    a: 'You earn 20% recurring commission on every active subscription generated through your unique Growth ID — for as long as those referrals stay subscribed.',
  },
  {
    q: 'Who can apply to become a Growth Partner?',
    a: 'Anyone — individuals, students, and organisations. Choose the partner path that fits you when you apply, and you’ll get your unique Growth ID.',
  },
  {
    q: 'How and when do I get paid?',
    a: 'Track your referrals and earnings in your dashboard and get paid after each billing cycle, once you reach the minimum payout threshold.',
  },
  {
    q: 'How do I share my Growth ID?',
    a: 'Share your unique Growth ID or referral link with friends, classmates, colleagues, or your wider community — anyone who subscribes through it is credited to you.',
  },
  {
    q: 'Is there any cost to join?',
    a: 'No. Applying to become a Growth Partner is completely free.',
  },
  {
    q: 'How do I track my referrals and earnings?',
    a: 'Your Growth Dashboard shows everyone you’ve invited, who signed up, active learners, and your earnings — updated every 24 hours.',
  },
]

export function GrowthPartnerPage() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <main>
      {/* Hero */}
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28">
        <div className="container-page">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            {/* Left: copy */}
            <motion.div
              variants={stagger(0.12)}
              initial="hidden"
              animate="show"
            >
              <motion.div variants={springUp}>
                <Eyebrow>Growth Partners</Eyebrow>
              </motion.div>
              <motion.h1
                variants={springUp}
                className="mt-5 text-[34px] font-semibold leading-[1.06] tracking-[-0.02em] text-foreground sm:text-[52px]"
              >
                Learn data. Share it.
                <br /> Earn as others grow.
              </motion.h1>
              <motion.p variants={springUp} className="mt-6 max-w-xl text-md text-muted sm:text-lg">
                Help more people build practical data skills while earning recurring rewards. Share
                your Growth ID, and earn 20% from every active subscription generated through your
                referrals.
              </motion.p>
              <motion.div variants={springUp} className="mt-9">
                <Button href={learningRoutes.growthPartner} size="lg" newTab>
                  Register to Become a Partner
                </Button>
              </motion.div>
              <motion.div variants={springUp} className="mt-8 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <img
                      key={i}
                      src={`/assets/gp-avatar-${i}.png`}
                      alt=""
                      className="h-10 w-10 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                </div>
                <p className="max-w-xs text-sm text-muted">
                  Join 100+ students and organizations already making an impact.
                </p>
              </motion.div>
            </motion.div>

            {/* Right: photo with floating dashboard card */}
            <motion.div
              initial={{ opacity: 0, y: 150 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 320, damping: 70, mass: 1, delay: 0.15 }}
              className="relative mx-auto w-full max-w-md lg:mr-0"
            >
              <img
                src="/assets/gp-hero.jpg"
                alt="Growth partners learning together"
                className="aspect-[4/5] w-full rounded-[10px] object-cover"
                loading="eager"
              />
              <div className="absolute -bottom-6 left-4 right-4 rounded-[10px] border border-border bg-gradient-to-b from-[#FFFFFF] to-[#FBFBFC] p-5 shadow-card-lg sm:right-auto sm:w-[300px] sm:-left-16 lg:-left-28">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-foreground">Your Growth Dashboard</p>
                  <span className="text-xs font-semibold text-accent">View</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {dashboardStats.map((s) => (
                    <div key={s.label} className="rounded-[10px] bg-surface p-3">
                      <p className="text-[11px] text-muted">{s.label}</p>
                      <p className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                        {s.value}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] text-muted-2">Data updates every 24 hours</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="container-page">
          <SectionHeading
            title="How it works"
            description="Start earning in four simple steps. Share AppsLevel with your network and earn 20% on every active subscription you refer."
          />
          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportReveal}
            className="mt-14 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4"
          >
            {steps.map((s) => (
              <motion.div
                key={s.n}
                variants={springUp}
                className="rounded-[10px] border border-border bg-gradient-to-b from-[#FFFFFF] to-[#FBFBFC] p-8"
              >
                <span className="text-2xl font-semibold text-accent">{s.n}</span>
                <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-foreground">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who can become a Growth Partner */}
      <section className="bg-[#f6f7f9] py-20 sm:py-24 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Who can become a Growth Partner"
            title={
              <>
                For people who want to grow <Accent>and help others grow</Accent> along the way.
              </>
            }
            description="Whether you’re building a side income, growing your campus network, or scaling learning across an organisation, there’s a partner path shaped for you."
          />

          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportReveal}
            className="mt-14 grid gap-[18px] lg:grid-cols-3"
          >
            {/* Individuals */}
            <motion.div
              variants={springUp}
              className="flex flex-col rounded-[10px] border border-border bg-gradient-to-b from-[#FFFFFF] to-[#FBFBFC] p-8"
            >
              <h3 className="text-xl font-semibold tracking-tight text-foreground">Individuals</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                Earn as you introduce friends, family, and your wider network to AppsLevel. A simple
                way to build recurring income around something you’re already excited to share.
              </p>
              <div className="mt-6 rounded-[10px] border border-border bg-surface/50 p-4">
                <div className="flex items-center justify-between gap-2 rounded-[10px] border border-border bg-white px-3 py-2">
                  <span className="truncate text-sm text-muted">appslvl.co/your-link</span>
                  <button className="flex shrink-0 items-center gap-1 text-xs font-semibold text-accent">
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </button>
                </div>
                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <p className="text-2xl font-semibold tracking-tight text-foreground">$240</p>
                    <p className="text-xs text-muted">earned this month</p>
                  </div>
                  <span className="rounded-md bg-success-soft px-2 py-1 text-xs font-semibold text-success">
                    18%
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Students */}
            <motion.div
              variants={springUp}
              className="flex flex-col rounded-[10px] border border-border bg-gradient-to-b from-[#FFFFFF] to-[#FBFBFC] p-8"
            >
              <h3 className="text-xl font-semibold tracking-tight text-foreground">Students</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                Turn your campus into a launchpad. Help classmates build in-demand data skills,
                sharpen your own portfolio, and earn steady rewards while you study.
              </p>
              <div className="mt-6 rounded-[10px] border border-border bg-surface/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">Campus referrals</span>
                  <span className="text-sm font-semibold text-foreground">8 / 20</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2">
                  <div className="h-full rounded-full bg-accent" style={{ width: '40%' }} />
                </div>
              </div>
            </motion.div>

            {/* Organisations */}
            <motion.div
              variants={springUp}
              className="flex flex-col rounded-[10px] border border-border bg-gradient-to-b from-[#FFFFFF] to-[#FBFBFC] p-8"
            >
              <h3 className="text-xl font-semibold tracking-tight text-foreground">Organisations</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                Upskill your team or organisation with AppsLevel and earn ongoing rewards as your
                members keep learning and growing together.
              </p>
              <div className="mt-6 rounded-[10px] border border-border bg-surface/50 p-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-muted">Active learners</p>
                    <p className="mt-1 text-xl font-semibold tracking-tight text-foreground">128</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Monthly reward</p>
                    <p className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                      $2,340
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {['A', 'M', 'S', 'K'].map((x) => (
                      <span
                        key={x}
                        className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-accent-soft text-[10px] font-semibold text-accent"
                      >
                        {x}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-muted">+124 members</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <FAQ
        items={gpFaqs}
        description="Everything you need to know about the AppsLevel Growth Partner program — from earnings and eligibility to payouts and tracking."
      />
    </main>
  )
}
