import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Check } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'
import { FAQ } from '../components/FAQ'
import { fadeUp, viewportReveal } from '../lib/motion'

const options = [
  {
    icon: Mail,
    title: 'Set up your Enterprise Learning.',
    description: 'See for yourself how AppsLevel Enterprise learning helps your teams & organisation.',
  },
  {
    icon: Phone,
    title: 'Get a product demo.',
    description: 'Discover the value of AppsLevel Analytics for your gaming studios.',
  },
]

const reasons = [
  'General inquiry',
  'Enterprise learning',
  'Product demo',
  'Partnership',
  'Support',
]

const field =
  'w-full rounded-xl border border-border bg-white px-4 py-3.5 text-sm text-foreground placeholder:text-muted-2 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15'

const label = 'mb-2 block text-sm font-semibold text-foreground'

function ContactForm() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success-soft text-success">
          <Check className="h-6 w-6" strokeWidth={2.5} />
        </span>
        <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
          Thanks for reaching out
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          We’ve received your message and our team will get back to you shortly.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit}>
      <h3 className="text-[30px] font-semibold tracking-tight text-foreground sm:text-[36px]">
        Send us a message
      </h3>
      <p className="mt-2 text-md text-muted">Fill out the form to reach out.</p>

      <div className="mt-8 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <span className={label}>Name</span>
            <input name="name" required placeholder="Enter your name" className={field} />
          </div>
          <div>
            <span className={label}>Email</span>
            <input
              name="email"
              type="email"
              required
              placeholder="Enter your email"
              className={field}
            />
          </div>
        </div>

        <div>
          <span className={label}>Reason for Contact</span>
          <select name="reason" required defaultValue="" className={`${field} text-muted-2`}>
            <option value="" disabled>
              Select reason
            </option>
            {reasons.map((r) => (
              <option key={r} value={r} className="text-foreground">
                {r}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className={label}>Message</span>
          <textarea
            name="message"
            required
            rows={6}
            placeholder="Type your message here"
            className={`${field} resize-none`}
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-8 inline-flex h-[56px] w-full items-center justify-center rounded-xl bg-accent text-md font-semibold text-white transition-colors hover:bg-accent-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2"
      >
        Send Message
      </button>
    </form>
  )
}

export function ContactPage() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <main>
      <section className="pt-32 sm:pt-40 lg:pt-44">
        <div className="container-page">
          <SectionHeading
            as="h1"
            title="Get in touch with us"
            description="We’re here to help with any questions or support you need. Reach out to our team and we’ll get back to you as soon as possible."
          />

          {/* Contact section — matches the reference: one light container holding the
              option cards (left) and the message form (right). */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportReveal}
            className="mt-14 rounded-[24px] bg-surface/60 p-5 sm:p-8 lg:p-10"
          >
            <div className="grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              {/* Left: contact option cards */}
              <div className="flex flex-col gap-5">
                {options.map((o) => (
                  <div
                    key={o.title}
                    className="flex items-start gap-4 rounded-2xl border border-border bg-white p-6 shadow-card"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f3f4f6] text-foreground">
                      <o.icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        {o.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{o.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right: message form */}
              <ContactForm />
            </div>
          </motion.div>
        </div>
      </section>

      <FAQ />
    </main>
  )
}
