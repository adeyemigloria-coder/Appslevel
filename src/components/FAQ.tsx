import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'
import { Link } from '../lib/router'

export interface QA {
  q: string
  a: string
}

const defaultFaqs: QA[] = [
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
    q: 'Do you offer a student discount?',
    a: 'Yes. Verified students get AppsLevel Student for $19.99/month — 60% off the standard plan. Verify your student status with your institutional email when you are ready to subscribe.',
  },
]

const SUPPORT_PHOTO = '/assets/faq-support.jpg'

function FAQItem({
  item,
  open,
  onToggle,
  index,
}: {
  item: QA
  open: boolean
  onToggle: () => void
  index: number
}) {
  const panelId = `faq-panel-${index}`
  const btnId = `faq-button-${index}`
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
          id={btnId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
        >
          <span className="text-md font-semibold text-foreground">{item.q}</span>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="text-muted"
          >
            <ChevronDown className="h-5 w-5" />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={btnId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function FAQ({
  items = defaultFaqs,
  description = 'Everything you need to know about the AppsLevel Learning Program — from course structure and prerequisites to practical projects and career opportunities.',
  contactTitle,
  contactBody = 'Still have questions? Our support team is here to help you understand the program, get started, and make the most of your learning experience.',
}: {
  items?: QA[]
  description?: string
  contactTitle?: string
  contactBody?: string
} = {}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Left */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="FAQs"
              title="Got Questions?"
              description={description}
            />
            <Link
              to="/faqs"
              className="mt-5 inline-block text-sm font-semibold text-accent hover:text-accent-dark"
            >
              View all FAQs
            </Link>

            <div className="relative mt-8 overflow-hidden rounded-xl">
              <img
                src={SUPPORT_PHOTO}
                alt="AppsLevel support team ready to help you get started"
                className="h-64 w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                {contactTitle && (
                  <p className="text-md font-semibold text-white">{contactTitle}</p>
                )}
                <p className={'text-sm leading-relaxed text-white/85' + (contactTitle ? ' mt-2' : '')}>
                  {contactBody}
                </p>
                <Link
                  to="/contact"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white"
                >
                  Contact us <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}
            className="space-y-3"
          >
            {items.map((item, i) => (
              <FAQItem
                key={item.q}
                item={item}
                index={i}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
