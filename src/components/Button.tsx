import { forwardRef, useState } from 'react'
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { cn } from '../lib/cn'
import { isInternal, navigate } from '../lib/router'

type Variant = 'primary' | 'secondary' | 'text' | 'white' | 'glass'
type Size = 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  href?: string
  withArrow?: boolean
  fullWidthMobile?: boolean
  /** Open the href in a new tab (for external destinations). */
  newTab?: boolean
  children: ReactNode
}

const base =
  'group inline-flex items-center justify-center gap-2 rounded-[14px] font-semibold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-white hover:bg-accent-dark active:scale-[0.98] shadow-[0_6px_18px_rgba(30,85,205,0.24)]',
  secondary:
    'bg-white text-foreground border border-border hover:border-foreground/20 hover:bg-surface active:scale-[0.98]',
  white:
    'bg-white text-foreground hover:bg-white/90 active:scale-[0.98] shadow-[0_6px_18px_rgba(11,12,43,0.14)]',
  text: 'text-accent hover:text-accent-dark px-0 rounded-none',
  glass: 'bg-white/15 text-white hover:bg-white/25 active:scale-[0.98]',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-[54px] px-7 text-md',
}

// Spring for the button text roll on hover.
const textSpring = { type: 'spring', stiffness: 600, damping: 60, mass: 4, delay: 0 } as const

export const Button = forwardRef<HTMLButtonElement & HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      href,
      withArrow = false,
      fullWidthMobile = false,
      newTab = false,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const [hovered, setHovered] = useState(false)

    const classes = cn(
      base,
      variants[variant],
      variant !== 'text' && sizes[size],
      fullWidthMobile && 'w-full sm:w-auto',
      className,
    )

    const hoverHandlers = {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
    }

    const content = (
      <>
        {/* Text roll: on hover the label scrolls up out of the window and an
            identical copy rolls in from below, springing into place. */}
        <span className="inline-block h-[1.5em] overflow-hidden align-middle">
          <motion.span
            className="block"
            animate={{ y: hovered ? '-50%' : '0%' }}
            transition={textSpring}
          >
            <span className="block h-[1.5em] leading-[1.5em]">{children}</span>
            <span className="block h-[1.5em] leading-[1.5em]" aria-hidden>
              {children}
            </span>
          </motion.span>
        </span>
        {withArrow && (
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            aria-hidden
          />
        )}
      </>
    )

    if (href) {
      // Route internal destinations ("/contact", "/#programs") client-side.
      // New-tab links keep the browser's default behaviour.
      const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
        if (newTab || !isInternal(href) || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0)
          return
        e.preventDefault()
        navigate(href)
      }
      const externalProps = newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}
      return (
        <a
          ref={ref}
          href={href}
          className={classes}
          onClick={onClick}
          {...externalProps}
          {...hoverHandlers}
        >
          {content}
        </a>
      )
    }

    return (
      <button ref={ref} className={classes} {...hoverHandlers} {...props}>
        {content}
      </button>
    )
  },
)

Button.displayName = 'Button'
