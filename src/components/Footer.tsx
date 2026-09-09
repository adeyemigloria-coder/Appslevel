import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Linkedin, Instagram, Twitter } from 'lucide-react'
import { Logo } from './Logo'
import { Button } from './Button'
import { Link } from '../lib/router'
import { socialLinks } from '../lib/links'
import { fadeUp, stagger, viewportReveal } from '../lib/motion'
import { cn } from '../lib/cn'

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Growth Partner', href: '/growth-partner' },
      { label: 'Contact', href: '/contact' },
      { label: 'FAQs', href: '/faqs' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms-of-service' },
    ],
  },
]

const socials = [
  { icon: Linkedin, label: 'LinkedIn', href: socialLinks.linkedin },
  { icon: Instagram, label: 'Instagram', href: socialLinks.instagram },
  { icon: Twitter, label: 'X', href: socialLinks.twitter },
]

// Blue CTA + footer content share this width — inset further than the grey background.
const inner =
  'mx-auto w-[calc(100%-32px)] max-w-[1712px] sm:w-[calc(100%-128px)] lg:w-[calc(100%-208px)]'

export function Footer({
  showCta = true,
  ctaTitle = (
    <>
      Ready to Advance
      <br /> Your Career?
    </>
  ),
  ctaBody = 'Build the analytics skills that companies value most through real projects, real data, and a clear, practical learning system.',
  ctaButtonLabel = 'Explore our Programs',
  ctaButtonHref = '/learning#programs',
  ctaButtonNewTab = false,
}: {
  showCta?: boolean
  ctaTitle?: ReactNode
  ctaBody?: ReactNode
  ctaButtonLabel?: string
  ctaButtonHref?: string
  ctaButtonNewTab?: boolean
}) {
  return (
    <footer className="relative isolate pt-6 sm:pt-10">
      {/* Layer 2 — Blue CTA panel, sits above the grey background. */}
      {showCta && (
      <div className={`relative z-20 ${inner}`}>
        <div className="relative overflow-hidden rounded-[24px] bg-accent px-6 py-20 text-center sm:px-16 sm:py-28">
          {/* Subtle grid texture (scrolling ticker), clipped by the rounded CTA. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 flex h-full w-max cta-ticker"
          >
            {[0, 1, 2].map((i) => (
              <img
                key={i}
                src="/assets/footer-cta.jpg"
                alt=""
                draggable={false}
                className="h-full w-auto max-w-none select-none"
              />
            ))}
          </div>

          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewportReveal}
            className="relative mx-auto max-w-2xl"
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-semibold tracking-[-0.02em] text-white sm:text-[48px] sm:leading-[1.1]"
            >
              {ctaTitle}
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-5 max-w-[640px] text-md text-white/80 sm:text-lg"
            >
              {ctaBody}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex justify-center">
              <Button href={ctaButtonHref} size="lg" variant="white" newTab={ctaButtonNewTab}>
                {ctaButtonLabel}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
      )}

      {/* Layers 0 + 1 — the grey background bleeds up behind the CTA's lower half
          and the footer content sits on top of it. When the CTA is hidden the
          overlap offset is dropped so the footer starts with normal spacing. */}
      <div className={cn('relative z-0', showCta && '-mt-[150px] sm:-mt-[220px]')}>
        {/* Layer 0 — grey background: ~24px viewport margins, rounded (incl. bottom). */}
        <div
          aria-hidden
          className="absolute inset-x-4 bottom-4 top-0 rounded-[24px] bg-[#FAFBFA] sm:inset-x-6 sm:bottom-6"
        />

        {/* Layer 1 — footer content. */}
        <div
          className={cn(
            'relative z-10 px-6 sm:px-0',
            inner,
            showCta ? 'pb-20 pt-[200px] sm:pb-28 sm:pt-[300px]' : 'pb-20 pt-20 sm:pb-28 sm:pt-24',
          )}
        >
          <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
            {/* Brand */}
            <div>
              <Logo />
              <p className="mt-5 max-w-[320px] text-md leading-relaxed text-muted">
                Learn data analytics. Understand business. Make better decisions.
              </p>
              <div className="mt-6 flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`AppsLevel on ${s.label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-white transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex gap-16 sm:justify-end sm:gap-24">
              {columns.map((col) => (
                <div key={col.title}>
                  <h3 className="text-md font-semibold text-foreground">{col.title}</h3>
                  <ul className="mt-5 space-y-4">
                    {col.links.map((link) => {
                      const cls =
                        'text-md text-muted transition-colors duration-200 hover:text-accent'
                      return (
                        <li key={link.label}>
                          {link.href.startsWith('/') ? (
                            <Link to={link.href} className={cls}>
                              {link.label}
                            </Link>
                          ) : (
                            <a href={link.href} className={cls}>
                              {link.label}
                            </a>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
