import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE_URL, canonicalUrl, isAppLanguage, stripLocale, type AppLanguage } from '../i18n/locale'
import { breadcrumbItems, getPageMeta } from './getPageMeta'

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector(selector)

  if (!element) {
    element = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
    document.head.appendChild(element)
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element?.setAttribute(key, value)
  })
}

function upsertJsonLd(id: string, data: unknown) {
  let element = document.getElementById(id) as HTMLScriptElement | null

  if (!element) {
    element = document.createElement('script')
    element.type = 'application/ld+json'
    element.id = id
    document.head.appendChild(element)
  }

  element.textContent = JSON.stringify(data)
}

export default function Seo({ notFound = false }: { notFound?: boolean }) {
  const location = useLocation()

  useEffect(() => {
    const { lang: pathLang, path } = stripLocale(location.pathname)
    const lang: AppLanguage = isAppLanguage(pathLang) ? pathLang : 'en'
    const meta = getPageMeta(lang, path, notFound || !pathLang)
    const canonical = notFound || !pathLang ? `${SITE_URL}/` : meta.canonical
    const enUrl = canonicalUrl('en', path)
    const arUrl = canonicalUrl('ar', path)

    document.title = meta.title
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'

    upsertMeta('meta[name="description"]', { name: 'description', content: meta.description })
    upsertMeta('meta[name="robots"]', { name: 'robots', content: meta.robots })
    upsertMeta('link[rel="canonical"]', { rel: 'canonical', href: canonical })
    upsertMeta('link[rel="alternate"][hreflang="en"]', { rel: 'alternate', hreflang: 'en', href: enUrl })
    upsertMeta('link[rel="alternate"][hreflang="ar"]', { rel: 'alternate', hreflang: 'ar', href: arUrl })
    upsertMeta('link[rel="alternate"][hreflang="x-default"]', { rel: 'alternate', hreflang: 'x-default', href: enUrl })
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: 'Shifaway' })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: meta.title })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: meta.description })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical })
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: lang === 'ar' ? 'ar_AE' : 'en_US' })
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary' })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: meta.title })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: meta.description })

    upsertJsonLd('shifaway-org-jsonld', {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Shifaway',
      url: SITE_URL,
      logo: `${SITE_URL}/images/shifaway.png`,
      description: 'Shifaway coordinates medical tourism, treatment planning, travel assistance and recovery stays with healthcare partners in India.',
      areaServed: 'IN',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
    })

    if (path === '/' && !notFound) {
      upsertJsonLd('shifaway-website-jsonld', {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Shifaway',
        url: canonicalUrl(lang, '/'),
        inLanguage: lang,
      })
    }

    if (path !== '/' && !notFound) {
      const crumbs = breadcrumbItems(lang, path)
      upsertJsonLd('shifaway-breadcrumb-jsonld', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: canonicalUrl(lang, item.path),
        })),
      })
    }

    if (path.startsWith('/services/') && !notFound) {
      upsertJsonLd('shifaway-service-jsonld', {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: meta.h1,
        description: meta.description,
        provider: {
          '@type': 'Organization',
          name: 'Shifaway',
          url: SITE_URL,
        },
        areaServed: 'Bengaluru, India',
        url: canonical,
      })
    }
  }, [location.pathname, notFound])

  return null
}
