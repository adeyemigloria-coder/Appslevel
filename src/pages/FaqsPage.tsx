import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { stagger, viewportReveal } from '../lib/motion'

interface QA {
  q: string
  a: string
}

const categories: { title: string; items: QA[] }[] = [
  {
    title: 'AppsLevel Platform',
    items: [
      {
        q: 'What is AppsLevel?',
        a: 'AppsLevel is an analytics and AI platform that helps mobile and console game studios understand, engage, and retain players by combining behavioural insights, churn prediction, and monetisation analysis in one place.',
      },
      {
        q: 'Who is AppsLevel for?',
        a: 'AppsLevel is designed for game product managers, data analysts, and LiveOps teams who want to quickly identify player behaviour shifts, understand why they happen, and take action to improve engagement and revenue.',
      },
      {
        q: 'What data sources can I connect?',
        a: 'You can integrate AppsLevel with your in-game event data, user acquisition campaigns, app store data, and internal CRM or monetisation systems via SDK or API.',
      },
      {
        q: 'How does AppsLevel’s AI detect churn or anomalies?',
        a: 'Our AI models analyse player actions, session frequency, spending patterns, and engagement signals to predict early churn risks and identify the key drivers behind them.',
      },
      {
        q: 'Is my data secure?',
        a: 'Absolutely. AppsLevel uses enterprise-grade encryption and complies with major privacy standards (GDPR, CCPA) to ensure your data is protected end-to-end.',
      },
      {
        q: 'How is AppsLevel priced?',
        a: 'We offer flexible plans based on monthly active users (MAUs) and the number of connected apps. Custom enterprise pricing is also available.',
      },
      {
        q: 'Does AppsLevel work for non-gaming apps?',
        a: 'Yes — while optimized for games, AppsLevel’s insights framework also supports eCommerce, media, fintech and other genres of apps.',
      },
    ],
  },
  {
    title: 'Learning',
    items: [
      {
        q: 'What is the AppsLevel Learning Program?',
        a: "AppsLevel is a guided learning program that teaches you how to think like an analyst. Through interactive lessons, real business scenarios, AI-powered coaching, and hands-on exercises, you'll learn how to use data to answer business questions and make confident decisions.",
      },
      {
        q: 'Who is this program designed for?',
        a: 'It’s built for aspiring and early-career analysts, career switchers, and anyone who wants to make evidence-based decisions with data — no matter which industry they come from.',
      },
      {
        q: 'Do I need any prior analytics or coding experience?',
        a: 'No prior experience is required. The Core Program starts from first principles and gradually introduces metrics, SQL, and dashboards as you progress into specialization tracks.',
      },
      {
        q: 'How long does the program take?',
        a: 'Most learners complete the Core Program in a few weeks at their own pace. Industry tracks typically run around six weeks each, and you can move as quickly or slowly as you like.',
      },
      {
        q: 'How is the content structured?',
        a: 'You start with Decision Making with Data, then unlock analyst specializations and industry tracks. Every module ends in a Decision Room challenge where you defend a recommendation using the numbers.',
      },
      {
        q: 'What makes AppsLevel different from other online learning platforms?',
        a: 'AppsLevel is outcome-driven: you work with realistic data, build a portfolio you can show, and can earn through the Growth Partner Program — so you’re not just watching tutorials, you’re building real experience.',
      },
      {
        q: 'Do you offer a student discount?',
        a: 'Yes. Verified students get AppsLevel Student for $19.99/month — 60% off the standard plan. Verify your student status with your institutional email when you are ready to subscribe.',
      },
    ],
  },
  {
    title: 'Growth Partner',
    items: [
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
    ],
  },
]

function FaqItem({ item, open, onToggle }: { item: QA; open: boolean; onToggle: () => void }) {
  return (
    <motion.div
      variants={{ hidden: { x: 100, scale: 1 }, show: { x: 0, scale: 1 } }}
      transition={{ type: 'spring', stiffness: 320, damping: 70, mass: 1 }}
      className={
        'rounded-xl border transition-colors ' +
        (open ? 'border-border bg-surface/50' : 'border-border bg-white hover:bg-surface/40')
      }
    >
      <h3>
        <button
          onClick={onToggle}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
        >
          <span className="text-md font-semibold text-foreground">{item.q}</span>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="shrink-0 text-muted"
          >
            <ChevronDown className="h-5 w-5" />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function FaqsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])
  const [openKey, setOpenKey] = useState<string | null>(categories[0].items[0].q)

  return (
    <main>
      <section className="pt-32 sm:pt-40 lg:pt-44">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[48px]">
              Frequently Asked Questions
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-md text-muted sm:text-lg">
              Find answers to the most common questions about AppsLevel Platform, Learning & Growth
              Partner.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-3xl space-y-14">
            {categories.map((cat) => (
              <div key={cat.title}>
                <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {cat.title}
                </h2>
                <motion.div
                  variants={stagger(0.12)}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewportReveal}
                  className="mt-5 space-y-3"
                >
                  {cat.items.map((item) => (
                    <FaqItem
                      key={item.q}
                      item={item}
                      open={openKey === item.q}
                      onToggle={() => setOpenKey(openKey === item.q ? null : item.q)}
                    />
                  ))}
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
