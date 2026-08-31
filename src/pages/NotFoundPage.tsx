import { Button } from '../components/Button'
import { Link } from '../lib/router'

const quickLinks = [
  { label: 'Platform', href: '/platform' },
  { label: 'Learning', href: '/learning' },
  { label: 'Growth Partner', href: '/growth-partner' },
  { label: 'Contact', href: '/contact' },
]

export function NotFoundPage() {
  return (
    <main className="container-page flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-accent">404</p>
      <h1 className="mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[48px]">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-md leading-relaxed text-muted sm:text-lg">
        The page you’re looking for doesn’t exist or has moved. Try one of the links below.
      </p>

      <div className="mt-8">
        <Button href="/" size="lg">
          Back to home
        </Button>
      </div>

      <nav aria-label="Popular pages" className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
        {quickLinks.map((l) => (
          <Link
            key={l.href}
            to={l.href}
            className="text-sm font-medium text-muted transition-colors duration-200 hover:text-accent"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </main>
  )
}
