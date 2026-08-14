import { LegalLayout } from '../components/LegalLayout'
import type { LegalSection } from '../components/LegalLayout'

const sections: LegalSection[] = [
  {
    heading: 'Eligibility',
    blocks: [
      {
        type: 'p',
        text: 'You must be at least 13 years old to use AppsLevel. If you are under the age of majority in your region, you must have permission from a parent or guardian.',
      },
    ],
  },
  {
    heading: 'Account Registration',
    blocks: [
      {
        type: 'p',
        text: 'To access certain features, you must create an account and provide accurate information. You are responsible for maintaining the confidentiality of your login credentials and for all activity that occurs under your account.',
      },
    ],
  },
  {
    heading: 'Use of Services',
    blocks: [
      { type: 'p', text: 'You agree to use AppsLevel only for lawful purposes and not to:' },
      {
        type: 'list',
        items: [
          'Copy, reverse engineer, or reproduce platform functionality',
          'Share login credentials',
          'Use content for unauthorized commercial purposes',
          'Upload malicious code or attempt unauthorized access',
          'Misrepresent your identity or data',
        ],
      },
    ],
  },
  {
    heading: 'Subscriptions & Payments',
    blocks: [
      {
        type: 'p',
        text: 'Some Services require payment or a subscription. By purchasing, you authorize AppsLevel to charge applicable fees. Fees are non-refundable unless explicitly stated. Subscription terms will be disclosed at the time of purchase. Prices may change with prior notice.',
      },
    ],
  },
  {
    heading: 'Intellectual Property',
    blocks: [
      {
        type: 'p',
        text: 'All AppsLevel content, including curriculum, platform design, code, and branding, is owned by AppsLevel or its licensors and protected by intellectual property laws.',
      },
      {
        type: 'p',
        text: 'You are granted a limited, non-exclusive, non-transferable license to use the content for personal or educational purposes only.',
      },
    ],
  },
  {
    heading: 'Educational & Analytics Disclaimer',
    blocks: [
      {
        type: 'p',
        text: 'AppsLevel provides educational content, training materials, and analytics tools for learning and informational purposes only. We do not guarantee specific outcomes, job placement, business results, or revenue performance.',
      },
    ],
  },
  {
    heading: 'Termination',
    blocks: [
      {
        type: 'p',
        text: 'AppsLevel may suspend or terminate access if these Terms are violated or if fraud, abuse, or security risks are detected. You may stop using the Services at any time.',
      },
    ],
  },
  {
    heading: 'Limitation of Liability',
    blocks: [
      {
        type: 'p',
        text: 'To the fullest extent permitted by law, AppsLevel is not liable for indirect, incidental, or consequential damages. Services are provided "as is" and "as available."',
      },
    ],
  },
  {
    heading: 'Governing Law',
    blocks: [
      {
        type: 'p',
        text: 'These Terms are governed by the laws of the United States, without regard to conflict-of-law principles.',
      },
    ],
  },
  {
    heading: 'Changes to Terms',
    blocks: [
      {
        type: 'p',
        text: 'We may update these Terms from time to time. Continued use of AppsLevel after updates constitutes acceptance.',
      },
    ],
  },
  {
    heading: 'Contact Us',
    blocks: [
      {
        type: 'p',
        text: 'If you have questions about these Terms, contact us at legal@appslevel.com.',
      },
    ],
  },
]

export function TermsOfServicePage() {
  return (
    <LegalLayout
      title="Terms of Service"
      updated="Dec 16, 2025"
      intro='These Terms of Service ("Terms") govern your use of the AppsLevel website, platform, learning products, analytics tools, and related services (the "Services"). By accessing or using AppsLevel, you agree to these Terms.'
      sections={sections}
    />
  )
}
