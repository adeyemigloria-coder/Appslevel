import { BarChart3 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '../../lib/cn'

/**
 * Pill-style eyebrow used across sections: light lavender chip with a small
 * brand icon and uppercase label. `onDark` renders the light-on-blue variant.
 * Pass `iconComponent` to swap the glyph (e.g. a rocket for Core Values).
 */
export function Eyebrow({
  children,
  onDark = false,
  icon = false,
  iconComponent: Icon = BarChart3,
  className,
}: {
  children: React.ReactNode
  onDark?: boolean
  icon?: boolean
  iconComponent?: LucideIcon
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-lg py-1.5 text-xs font-semibold uppercase tracking-[0.1em]',
        icon ? 'pl-1.5 pr-3' : 'px-3',
        onDark ? 'bg-white/10 text-white' : 'bg-accent-soft text-foreground',
        className,
      )}
    >
      {icon && (
        <span
          className={cn(
            'flex h-5 w-5 items-center justify-center rounded-md',
            onDark ? 'bg-white text-accent' : 'bg-accent text-white',
          )}
        >
          <Icon className="h-3 w-3" />
        </span>
      )}
      {children}
    </span>
  )
}
