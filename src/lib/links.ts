// Central definitions for outbound button routes and social links.
//
// The learning-app origin comes from NEXT_PUBLIC_LEARNING_URL (see .env). Vite
// exposes it through the NEXT_PUBLIC_ prefix configured in vite.config.ts; the
// trailing slash is trimmed so route paths compose cleanly.
const LEARNING_ORIGIN = (
  import.meta.env.NEXT_PUBLIC_LEARNING_URL ?? 'https://app.test.appslevel.com'
).replace(/\/+$/, '')

/** Auth/app destinations on the learning platform. */
export const learningRoutes = {
  /** Sign in (existing users). */
  signIn: `${LEARNING_ORIGIN}/auth/sign-in`,
  /** Get Started / Explore Starter Lessons. */
  signUp: `${LEARNING_ORIGIN}/auth/sign-up`,
  /** Request Pilot Access (Platform). */
  pilotAccess: `${LEARNING_ORIGIN}/auth/platform-pilot-access`,
  /** Register to Become a Partner (Growth Partner). */
  growthPartner: `${LEARNING_ORIGIN}/auth/sign-up?growth-partner=true`,
}

/** Official AppsLevel social profiles. */
export const socialLinks = {
  linkedin: 'https://www.linkedin.com/company/appslevel',
  twitter: 'https://x.com/AppsLevel',
  instagram: 'https://www.instagram.com/appslevel',
}
