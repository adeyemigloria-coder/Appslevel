import { socialLinks } from './links'

// Canonical origin of this marketing site, used for canonical URLs, Open Graph
// URLs, sitemap, and structured data. Overridable via NEXT_PUBLIC_SITE_URL.
export const SITE_URL = (
  import.meta.env.NEXT_PUBLIC_SITE_URL ?? 'https://appslevel.vercel.app'
).replace(/\/+$/, '')

export const SITE_NAME = 'AppsLevel'

/** Default social share image (a real product screenshot). */
export const DEFAULT_OG_IMAGE = '/assets/hero-dashboard.jpg'

/** Profiles used for sameAs in structured data. */
export const SAME_AS = [socialLinks.linkedin, socialLinks.twitter, socialLinks.instagram]

export interface PageMeta {
  /** Unique <title> for the route. */
  title: string
  /** Unique meta description for the route. */
  description: string
  /** Breadcrumb label for the route. */
  breadcrumb: string
  /** Optional route-specific social share image (path under /). */
  ogImage?: string
}

/** Per-route metadata, keyed by pathname. */
export const PAGES: Record<string, PageMeta> = {
  '/': {
    title: 'AppsLevel — Player Analytics & Data Learning',
    description:
      'AppsLevel helps game studios understand and retain players, and teaches anyone to think, measure, and decide with data through guided, real-world analytics.',
    breadcrumb: 'Home',
    ogImage: '/assets/hero-dashboard.jpg',
  },
  '/platform': {
    title: 'Player Analytics Platform for Game Studios — AppsLevel',
    description:
      'Understand player behaviour, predict churn, and grow revenue with AppsLevel — curated analytics packs, AI insights, and recommendations built for your game genre.',
    breadcrumb: 'Platform',
    ogImage: '/assets/platform-hero.png',
  },
  '/learning': {
    title: 'Learn to Think in Data — AppsLevel Learning',
    description:
      'Learn how analysts think, measure, and make decisions using realistic data, real business scenarios, AI coaching, and hands-on Decision Room challenges.',
    breadcrumb: 'Learning',
    ogImage: '/assets/hero-dashboard.jpg',
  },
  '/growth-partner': {
    title: 'Growth Partner Program — Earn with AppsLevel',
    description:
      'Share your Growth ID and earn 20% recurring commission on every active subscription you refer. Free to join — for individuals, students, and organisations.',
    breadcrumb: 'Growth Partner',
    ogImage: '/assets/gp-hero.jpg',
  },
  '/about': {
    title: 'About AppsLevel — Redefining How People Learn Data',
    description:
      'AppsLevel evolved from a consulting firm into a platform that makes analytics simple, accessible, and actionable — helping teams and learners decide with data.',
    breadcrumb: 'About',
    ogImage: '/assets/about-hero.jpg',
  },
  '/contact': {
    title: 'Contact AppsLevel — Talk to Our Team',
    description:
      'Get in touch with the AppsLevel team for enterprise learning, product demos, partnerships, or support. We’ll get back to you as soon as possible.',
    breadcrumb: 'Contact',
  },
  '/faqs': {
    title: 'FAQs — AppsLevel Platform, Learning & Growth Partner',
    description:
      'Answers to common questions about the AppsLevel analytics platform, the Learning program, and the Growth Partner Program.',
    breadcrumb: 'FAQs',
  },
  '/privacy-policy': {
    title: 'Privacy Policy — AppsLevel',
    description:
      'How AppsLevel collects, uses, and protects your personal data across our analytics platform and learning program.',
    breadcrumb: 'Privacy Policy',
  },
  '/terms-of-service': {
    title: 'Terms of Service — AppsLevel',
    description:
      'The terms and conditions governing your use of the AppsLevel analytics platform, learning program, and related services.',
    breadcrumb: 'Terms of Service',
  },
}

export const NOT_FOUND_META: PageMeta = {
  title: 'Page Not Found — AppsLevel',
  description:
    'The page you’re looking for doesn’t exist or has moved. Explore the AppsLevel platform, learning program, and more.',
  breadcrumb: 'Not found',
}

/** Ordered routes for the sitemap and other listings. */
export const INDEXABLE_ROUTES = Object.keys(PAGES)
