import { LegalLayout } from '../components/LegalLayout'
import type { LegalSection } from '../components/LegalLayout'

const sections: LegalSection[] = [
  {
    heading: 'Information We Collect',
    blocks: [
      { type: 'subheading', text: 'a. Information You Provide Directly' },
      { type: 'p', text: 'This includes:' },
      {
        type: 'list',
        items: [
          'Name',
          'Email address',
          'Account login information',
          'Payment and billing information (processed securely via third-party providers)',
          'Course enrolment details',
          'Messages or inquiries you send to us',
        ],
      },
      { type: 'subheading', text: 'b. Information Collected Automatically' },
      { type: 'p', text: 'When you use AppsLevel, we may collect:' },
      {
        type: 'list',
        items: [
          'Device and browser information',
          'IP address',
          'Usage data (pages visited, time spent, features used)',
          'Cookies and similar tracking technologies',
        ],
      },
      { type: 'subheading', text: 'c. Learning & Analytics Data' },
      { type: 'p', text: 'For educational and analytics features, we may collect:' },
      {
        type: 'list',
        items: [
          'Quiz results and learning progress',
          'Interactions with lessons or tools',
          'Aggregated and anonymised usage patterns',
        ],
      },
      { type: 'p', text: 'This data helps improve learning outcomes and platform performance.' },
    ],
  },
  {
    heading: 'How We Use Your Information',
    blocks: [
      { type: 'p', text: 'We use your information to:' },
      {
        type: 'list',
        items: [
          'Provide access to AppsLevel products and services',
          'Deliver educational content and analytics tools',
          'Process payments and subscriptions',
          'Communicate updates, support responses, and service notices',
          'Improve platform functionality and user experience',
          'Ensure security, fraud prevention, and compliance',
          'Analyze usage trends in aggregated, non-identifiable form',
        ],
      },
    ],
  },
  {
    heading: 'How We Share Information',
    blocks: [
      { type: 'p', text: 'AppsLevel does not sell your personal information. We may share information with:' },
      {
        type: 'list',
        items: [
          'Service providers such as payment processors, hosting providers, and analytics tools',
          'Legal authorities when required by law or to protect rights and safety',
          'Business partners in the event of a merger, acquisition, or asset sale',
        ],
      },
      { type: 'p', text: 'All partners are required to handle data securely and only for approved purposes.' },
    ],
  },
  {
    heading: 'Data Security',
    blocks: [
      {
        type: 'p',
        text: 'We implement reasonable technical and organizational measures to protect your data. However, no system is completely secure, and we cannot guarantee absolute security.',
      },
    ],
  },
  {
    heading: 'Cookies & Tracking Technologies',
    blocks: [
      {
        type: 'p',
        text: 'AppsLevel uses cookies and similar technologies to maintain login sessions, understand usage patterns, and improve site performance. You can manage cookie preferences through your browser settings.',
      },
    ],
  },
  {
    heading: 'Your Rights',
    blocks: [
      {
        type: 'p',
        text: 'Depending on your location, you may have the right to access, correct, or delete your personal data, as well as opt out of marketing communications. Requests can be sent to privacy@appslevel.com.',
      },
    ],
  },
  {
    heading: 'Children’s Privacy',
    blocks: [
      {
        type: 'p',
        text: 'AppsLevel does not knowingly collect personal information from children under 13 without parental consent. If you believe a child has provided personal data, please contact us.',
      },
    ],
  },
  {
    heading: 'Changes to This Policy',
    blocks: [
      {
        type: 'p',
        text: 'We may update this Privacy Policy periodically. Updates will be posted on this page with a revised effective date.',
      },
    ],
  },
  {
    heading: 'Contact Us',
    blocks: [
      {
        type: 'p',
        text: 'If you have questions about this Privacy Policy or how your data is handled, contact us at privacy@appslevel.com.',
      },
    ],
  },
]

export function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="Dec 16, 2025"
      intro='AppsLevel ("we," "our," or "us") values your privacy. This Privacy Policy explains how we collect, use, protect, and share information when you use our website, platform, learning products, and services (collectively, the "Services"). By accessing or using AppsLevel, you agree to the practices described in this Policy.'
      sections={sections}
    />
  )
}
