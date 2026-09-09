import { lazy, Suspense, useLayoutEffect } from 'react'
import type { ComponentType } from 'react'
import { Navigation } from './components/Navigation'
import { Footer } from './components/Footer'
import { Seo } from './components/Seo'
import { useLocation } from './lib/router'
import { learningRoutes } from './lib/links'

// Route components are code-split so each page ships as its own chunk and the
// initial bundle stays small. Named exports are adapted to lazy's default shape.
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })))
const LearningPage = lazy(() => import('./pages/LearningPage').then((m) => ({ default: m.LearningPage })))
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })))
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })))
const PlatformPage = lazy(() => import('./pages/PlatformPage').then((m) => ({ default: m.PlatformPage })))
const GrowthPartnerPage = lazy(() =>
  import('./pages/GrowthPartnerPage').then((m) => ({ default: m.GrowthPartnerPage })),
)
const FaqsPage = lazy(() => import('./pages/FaqsPage').then((m) => ({ default: m.FaqsPage })))
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })),
)
const TermsOfServicePage = lazy(() =>
  import('./pages/TermsOfServicePage').then((m) => ({ default: m.TermsOfServicePage })),
)
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))

const ROUTES: Record<string, ComponentType> = {
  '/': HomePage,
  '/learning': LearningPage,
  '/contact': ContactPage,
  '/about': AboutPage,
  '/platform': PlatformPage,
  '/refer-earn': GrowthPartnerPage,
  '/faqs': FaqsPage,
  '/privacy-policy': PrivacyPolicyPage,
  '/terms-of-service': TermsOfServicePage,
}

// Renamed routes. Production serves a 301 from vercel.json; this map resolves
// the target synchronously so dev/preview and direct SPA loads render the new
// page with no 404 flash, then the effect cleans the URL bar via replaceState.
const LEGACY_REDIRECTS: Record<string, string> = {
  '/growth-partner': '/refer-earn',
}

export default function App() {
  const rawPath = useLocation()
  const path = LEGACY_REDIRECTS[rawPath] ?? rawPath
  const Matched = ROUTES[path]
  const notFound = !Matched
  const Page = Matched ?? NotFoundPage

  // Rewrite the address bar for a renamed route without adding a history entry.
  useLayoutEffect(() => {
    const target = LEGACY_REDIRECTS[rawPath]
    if (target) window.history.replaceState({}, '', target + window.location.hash)
  }, [rawPath])

  // On a page change, reset to the top before the browser paints so that
  // scroll-reveal animations evaluate their viewport from the top of the new
  // page and play as the user scrolls down. Hash links manage their own scroll.
  useLayoutEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [path])

  return (
    <div className="min-h-screen bg-background">
      <Seo path={path} notFound={notFound} />
      <Navigation />
      {/* Reserve the page's space while its lazy chunk loads so the footer
          never flashes into view above the hero during navigation. */}
      <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
        <Page />
      </Suspense>
      <Footer
        showCta={!notFound && path !== '/'}
        {...(path === '/refer-earn'
          ? {
              ctaTitle: 'Ready to help more people build practical data skills?',
              ctaBody: 'Become one of our first Growth Partners.',
              ctaButtonLabel: 'Start Referring Now',
              ctaButtonHref: learningRoutes.growthPartner,
              ctaButtonNewTab: true,
            }
          : {})}
      />
    </div>
  )
}
