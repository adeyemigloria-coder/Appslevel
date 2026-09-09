import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { SectionHeading } from '../components/ui/SectionHeading'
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
    title: 'Get Your Unique Referral Link',
    description:
      'Complete your application and get your unique Growth ID and dashboard to start referring and earning.',
  },
  {
    n: '02',
    title: 'Share Your Referral Link & Start Growing',
    description:
      'Share your link with friends, classmates, colleagues, or anyone in your network who could benefit from AppsLevel.',
  },
  {
    n: '03',
    title: 'Earn 20% on Every Active Subscription',
    description:
      'Earn 20% recurring commission on every active subscription made through your Referral Link.',
  },
  {
    n: '04',
    title: 'Track Your Earnings & Get Paid',
    description:
      'Track your referrals, earnings, and payouts from your dashboard. Get paid after each billing cycle.',
  },
]

const gpFaqs = [
  {
    q: 'How does the referral program work?',
    a: 'Sign up for the referral program, get your unique Referral Link, and share it with your network. When someone signs up and subscribes through your link, you earn 20% recurring commission for as long as they stay subscribed.',
  },
  {
    q: 'When do I get paid?',
    a: 'Payouts are processed after each billing cycle, once we’ve confirmed that your referral’s subscription was active during that cycle.',
  },
  {
    q: 'How long do I earn from my referrals?',
    a: 'You earn 20% recurring commission for the lifetime of each active subscription referred through your Referral Link.',
  },
  {
    q: 'Who can join the referral program?',
    a: 'Anyone. Whether you’re an individual, a student, or simply someone who wants to share AppsLevel with your network, you can join the referral program and earn from your referrals.',
  },
  {
    q: 'When will I receive my earnings?',
    a: 'Earnings are paid monthly after each billing cycle closes, once your commissions are confirmed.',
  },
  {
    q: 'How can I track my referrals and earnings?',
    a: 'Your Referral Dashboard lets you track clicks, sign-ups, active subscribers, commissions, and payouts in one place.',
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
                <Eyebrow>Refer and Earn</Eyebrow>
              </motion.div>
              <motion.h1
                variants={springUp}
                className="mt-5 text-[34px] font-semibold leading-[1.06] tracking-[-0.02em] text-foreground sm:text-[52px]"
              >
                Refer. Earn.
                <br /> Stack your rewards.
              </motion.h1>
              <motion.p variants={springUp} className="mt-6 max-w-xl text-md text-muted sm:text-lg">
                Help more people build practical data skills. Refer AppsLevel to friends,
                classmates, colleagues, or your community and earn rewards as they keep learning.
              </motion.p>
              <motion.div variants={springUp} className="mt-9">
                <Button href={learningRoutes.growthPartner} size="lg" newTab>
                  Start Referring Now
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
                  Join 100+ people already making an impact.
                </p>
              </motion.div>
            </motion.div>

            {/* Right: photo with floating dashboard card */}
            <motion.div
              initial={{ opacity: 0, y: 150 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 70, mass: 1, delay: 0.15 }}
              className="relative mx-auto w-full max-w-md lg:mr-0"
            >
              <img
                src="/assets/gp-hero.jpg"
                alt="Growth partners learning together"
                className="aspect-[4/5] w-full rounded-[10px] object-cover"
                loading="eager"
                decoding="async"
              />
              <div className="absolute -bottom-6 left-4 right-4 rounded-[10px] border border-border bg-gradient-to-b from-[#FFFFFF] to-[#FBFBFC] p-5 shadow-card-lg sm:right-auto sm:w-[300px] sm:-left-16 lg:-left-28">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-foreground">Your Referral Dashboard</p>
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
            description="Start earning in four simple steps. Refer AppsLevel to your network and earn a 20% recurring commission on every active subscription you refer."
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
                <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight text-foreground">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who can join the referral program */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 320, damping: 70, mass: 1, delay: 0.1 }}
            >
              <img
                src="/assets/gp-referral.jpg"
                alt="Two professionals reviewing data together at a desk"
                width={1249}
                height={703}
                loading="lazy"
                decoding="async"
                className="h-[360px] w-full rounded-[16px] object-cover sm:h-[460px] lg:h-[536px]"
              />
            </motion.div>

            {/* Copy */}
            <motion.div
              variants={stagger(0.1)}
              initial="hidden"
              whileInView="show"
              viewport={viewportReveal}
            >
              <motion.div variants={springUp}>
                <Eyebrow>Who can join the referral program?</Eyebrow>
              </motion.div>
              <motion.h2
                variants={springUp}
                className="mt-5 text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[44px]"
              >
                For anyone who wants to grow and help others grow along the way.
              </motion.h2>
              <motion.p
                variants={springUp}
                className="mt-5 max-w-xl text-md leading-relaxed text-muted sm:text-lg"
              >
                Know someone who could benefit from practical data skills? Share AppsLevel with your
                network and earn recurring income when they subscribe through your Referral Link.
              </motion.p>
              <motion.div variants={springUp} className="mt-8">
                <Button href={learningRoutes.growthPartner} size="lg" newTab>
                  Start Referring Now
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <FAQ
        items={gpFaqs}
        description="Everything you need to know about the AppsLevel Growth Partner program — from earnings and eligibility to payouts and tracking."
        contactTitle="Represent a school, organization, or community?"
        contactBody="Bring AppsLevel to your learners, team, or members. Let’s build something that works for your group."
      />
    </main>
  )
}
