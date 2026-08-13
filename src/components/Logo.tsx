import { cn } from '../lib/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn('flex items-center gap-2', className)} aria-label="AppsLevel home">
      <img
        src="/assets/logo-full.png"
        alt="AppsLevel"
        width={826}
        height={168}
        className="h-7 w-auto"
      />
    </a>
  )
}
