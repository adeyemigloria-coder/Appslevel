import { useEffect, useState } from 'react'
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'

// Own scroll position ourselves: the browser must not restore an old scroll
// offset on reload / back-forward, or scroll-reveal animations evaluate their
// viewport while mid-page and fire before the user scrolls to them.
if (typeof history !== 'undefined' && 'scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
}

/** Current pathname, kept in sync with browser history. */
export function useLocation() {
  const [path, setPath] = useState(() => window.location.pathname)
  useEffect(() => {
    const onChange = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onChange)
    return () => window.removeEventListener('popstate', onChange)
  }, [])
  return path
}

/** Smoothly scroll to a `#hash` target once the destination page has rendered. */
export function scrollToHash(hash: string) {
  if (!hash) {
    window.scrollTo({ top: 0 })
    return
  }
  requestAnimationFrame(() => {
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
  })
}

/** Client-side navigation: updates history, notifies listeners, handles hash scroll. */
export function navigate(to: string) {
  const url = new URL(to, window.location.origin)
  if (url.pathname !== window.location.pathname || url.hash !== window.location.hash) {
    window.history.pushState({}, '', url)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
  // Hash targets scroll here; a plain page change is scrolled to top by App
  // once the new page has mounted (see App's useLayoutEffect), so reveal
  // animations evaluate from the top of the fresh page.
  if (url.hash) scrollToHash(url.hash)
}

/** True for in-app destinations ("/contact", "/#programs") we should route internally. */
export function isInternal(href?: string) {
  return !!href && href.startsWith('/')
}

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
  children: ReactNode
}

export function Link({ to, children, onClick, ...rest }: LinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    navigate(to)
    onClick?.(e)
  }
  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
