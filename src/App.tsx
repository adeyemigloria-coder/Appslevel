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
  '/growth-partner': GrowthPartnerPage,
  '/faqs': FaqsPage,
  '/privacy-policy': PrivacyPolicyPage,
  '/terms-of-service': TermsOfServicePage,
}

export default function App() {
  const path = useLocation()
  const Matched = ROUTES[path]
  const notFound = !Matched
  const Page = Matched ?? NotFoundPage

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
        {...(path === '/growth-partner'
          ? {
              ctaTitle: 'Ready to help more people build practical data skills?',
              ctaBody: 'Become one of our first Growth Partners.',
              ctaButtonLabel: 'Start Referring',
              ctaButtonHref: learningRoutes.growthPartner,
              ctaButtonNewTab: true,
            }
          : {})}
      />
    </div>
  )
}
