import { cn } from '../lib/cn'
import { Link } from '../lib/router'

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn('flex items-center gap-2', className)} aria-label="AppsLevel home">
      <img
        src="/assets/logo-full.png"
        alt="AppsLevel"
        width={826}
        height={168}
        className="h-7 w-auto"
      />
    </Link>
  )
}
