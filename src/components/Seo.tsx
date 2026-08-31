import { useEffect } from 'react'
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  SAME_AS,
  PAGES,
  NOT_FOUND_META,
  type PageMeta,
} from '../lib/site'

/** Create or update a <meta name|property="..."> tag. */
function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Create or update a <link rel="..."> tag. */
function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/** Create or update a JSON-LD <script> identified by data-seo. */
function setJsonLd(id: string, data: unknown) {
  let el = document.head.querySelector<HTMLScriptElement>(`script[data-seo="${id}"]`)
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.setAttribute('data-seo', id)
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

function absolute(path: string) {
  return `${SITE_URL}${path === '/' ? '/' : path}`
}

function buildGraph(path: string, meta: PageMeta, canonical: string, ogImage: string) {
  const org = {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/logo-full.png`,
    image: ogImage,
    description:
      'AppsLevel is an analytics and AI platform that helps game studios understand and retain players, and teaches people to think, measure, and decide with data.',
    areaServed: 'Worldwide',
    sameAs: SAME_AS,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      url: `${SITE_URL}/contact`,
    },
  }

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: PAGES['/'].description,
    publisher: { '@id': `${SITE_URL}/#organization` },
  }

  const webpage = {
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    primaryImageOfPage: ogImage,
  }

  // Home is a single crumb; deeper routes are Home → Page.
  const items =
    path === '/'
      ? [{ name: 'Home', item: `${SITE_URL}/` }]
      : [
          { name: 'Home', item: `${SITE_URL}/` },
          { name: meta.breadcrumb, item: canonical },
        ]
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${canonical}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.item,
    })),
  }

  return { '@context': 'https://schema.org', '@graph': [org, website, webpage, breadcrumb] }
}

/**
 * Manages per-route document head: title, description, canonical, Open Graph /
 * Twitter cards, robots, and JSON-LD structured data. Renders nothing.
 */
export function Seo({ path, notFound = false }: { path: string; notFound?: boolean }) {
  useEffect(() => {
    const meta = notFound ? NOT_FOUND_META : PAGES[path] ?? NOT_FOUND_META
    const canonical = absolute(path)
    const ogImage = `${SITE_URL}${meta.ogImage ?? DEFAULT_OG_IMAGE}`

    document.title = meta.title
    setMeta('name', 'description', meta.description)
    setMeta('name', 'robots', notFound ? 'noindex, follow' : 'index, follow')
    setLink('canonical', canonical)

    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', SITE_NAME)
    setMeta('property', 'og:title', meta.title)
    setMeta('property', 'og:description', meta.description)
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:image', ogImage)

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', meta.title)
    setMeta('name', 'twitter:description', meta.description)
    setMeta('name', 'twitter:image', ogImage)

    setJsonLd('graph', buildGraph(path, meta, canonical, ogImage))
  }, [path, notFound])

  return null
}
