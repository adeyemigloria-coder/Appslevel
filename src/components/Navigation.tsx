import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from './Button'
import { Logo } from './Logo'
import { Link } from '../lib/router'
import { learningRoutes } from '../lib/links'
import { cn } from '../lib/cn'

const links = [
  { label: 'Platform', href: '/platform' },
  { label: 'Learning', href: '/learning' },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <motion.header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <div className="container-page">
        <nav
          className={cn(
            'flex h-14 items-center justify-between rounded-xl border px-3 pl-4 transition-all duration-300 sm:h-16',
            scrolled
              ? 'border-border bg-white/85 shadow-nav backdrop-blur-md'
              : 'border-transparent bg-surface/70 backdrop-blur-sm',
          )}
        >
          <Logo />

          <div className="hidden items-center gap-6 md:flex">
            <ul className="flex items-center gap-6">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm font-medium text-foreground/80 transition-colors duration-200 hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3">
              <Button
                href={learningRoutes.signIn}
                variant="white"
                size="md"
                newTab
                className="!shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)]"
              >
                Sign in
              </Button>
              <Button href={learningRoutes.signUp} size="md" newTab>
                Get Started
              </Button>
            </div>
          </div>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              className="md:hidden"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <div className="mt-2 rounded-xl border border-border bg-white p-4 shadow-nav">
                <ul className="flex flex-col">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        onClick={() => setOpen(false)}
                        className="block border-b border-border/60 py-3.5 text-lg font-medium text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3 pt-4">
                  <Button
                    href={learningRoutes.signIn}
                    variant="white"
                    size="lg"
                    fullWidthMobile
                    newTab
                    onClick={() => setOpen(false)}
                    className="!shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)]"
                  >
                    Sign in
                  </Button>
                  <Button href={learningRoutes.signUp} size="lg" fullWidthMobile newTab onClick={() => setOpen(false)}>
                    Get Started
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
