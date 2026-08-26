import { Navigation } from './components/Navigation'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { LearningPage } from './pages/LearningPage'
import { ContactPage } from './pages/ContactPage'
import { AboutPage } from './pages/AboutPage'
import { PlatformPage } from './pages/PlatformPage'
import { GrowthPartnerPage } from './pages/GrowthPartnerPage'
import { FaqsPage } from './pages/FaqsPage'
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage'
import { TermsOfServicePage } from './pages/TermsOfServicePage'
import { useLayoutEffect } from 'react'
import { useLocation } from './lib/router'

function Page({ path }: { path: string }) {
  if (path === '/learning') return <LearningPage />
  if (path === '/contact') return <ContactPage />
  if (path === '/about') return <AboutPage />
  if (path === '/platform') return <PlatformPage />
  if (path === '/growth-partner') return <GrowthPartnerPage />
  if (path === '/faqs') return <FaqsPage />
  if (path === '/privacy-policy') return <PrivacyPolicyPage />
  if (path === '/terms-of-service') return <TermsOfServicePage />
  return <HomePage />
}

export default function App() {
  const path = useLocation()

  // On a page change, reset to the top before the browser paints so that
  // scroll-reveal animations evaluate their viewport from the top of the new
  // page and play as the user scrolls down. Hash links manage their own scroll.
  useLayoutEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [path])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Page path={path} />
      <Footer showCta={path !== '/'} />
    </div>
  )
}
