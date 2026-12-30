import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { LANGUAGES, SITE_URL, allPaths, canonicalUrl, pageMeta } from './seo-data.mjs'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(rootDir, 'dist')

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function upsertTag(html, pattern, replacement) {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement)
  }

  return html.replace('</head>', `    ${replacement}\n  </head>`)
}

function hreflangTags(pagePath) {
  return [
    `<link rel="alternate" hreflang="en" href="${canonicalUrl('en', pagePath)}" />`,
    `<link rel="alternate" hreflang="ar" href="${canonicalUrl('ar', pagePath)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${canonicalUrl('en', pagePath)}" />`,
  ].join('\n    ')
}

function jsonLd(lang, pagePath, meta) {
  const graphs = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Shifaway',
      url: SITE_URL,
      logo: `${SITE_URL}/images/shifaway.png`,
      description: 'Shifaway coordinates medical tourism, treatment planning, travel assistance and recovery stays with healthcare partners in India.',
    },
  ]

  if (pagePath === '/') {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Shifaway',
      url: canonicalUrl(lang, '/'),
      inLanguage: lang,
    })
  } else {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'ar' ? 'الرئيسية' : 'Home', item: canonicalUrl(lang, '/') },
        { '@type': 'ListItem', position: 2, name: meta.h1, item: canonicalUrl(lang, pagePath) },
      ],
    })
  }

  if (pagePath.startsWith('/services/')) {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: meta.h1,
      description: meta.description,
      provider: { '@type': 'Organization', name: 'Shifaway', url: SITE_URL },
      areaServed: 'Bengaluru, India',
      url: canonicalUrl(lang, pagePath),
    })
  }

  return graphs.map((graph) => `<script type="application/ld+json">${JSON.stringify(graph)}</script>`).join('\n    ')
}

function staticBody(lang, pagePath, meta) {
  const prefix = `/${lang}`
  const contact = `${prefix}/contact`
  const links = [
    [`${prefix}`, lang === 'ar' ? 'الرئيسية' : 'Home'],
    [`${prefix}/about`, lang === 'ar' ? 'من نحن' : 'About'],
    [`${prefix}/services`, lang === 'ar' ? 'الخدمات' : 'Services'],
    [`${prefix}/treatments`, lang === 'ar' ? 'العلاجات' : 'Treatments'],
    [`${prefix}/partners`, lang === 'ar' ? 'الشركاء' : 'Partners'],
    [`${prefix}/process`, lang === 'ar' ? 'آلية العمل' : 'Our Process'],
    [`${prefix}/contact`, lang === 'ar' ? 'اتصل بنا' : 'Contact'],
  ]

  return `
    <div class="shell min-h-screen bg-white">
      <nav class="bg-[#071B4A] text-white">
        <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="${prefix}" class="flex items-center gap-2">
            <img src="/images/shifaway.png" alt="Shifaway medical tourism and healthcare coordination" width="42" height="42" style="height:42px;width:42px;object-fit:contain;border-radius:8px;background:white;padding:4px;" />
            <div>
              <div class="text-xs font-semibold uppercase tracking-wider">Shifaway</div>
            </div>
          </a>
          <a href="${contact}" class="rounded bg-[#E0B04B] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#06122F]">
            ${lang === 'ar' ? 'احصل على تقدير التكلفة' : 'Estimate Your Cost'}
          </a>
        </div>
      </nav>
      <main>
        <section class="relative flex min-h-[90vh] items-center overflow-hidden bg-[#06122F] text-white">
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(244,197,66,0.18),transparent_32%),linear-gradient(120deg,#071B4A_0%,#06122F_55%,#022c22_100%)]"></div>
          <div class="relative z-20 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <h1 class="mb-4 text-5xl font-bold leading-tight md:text-7xl">${escapeHtml(meta.h1)}</h1>
            <p class="mb-8 max-w-lg text-lg text-gray-300">${escapeHtml(meta.intro)}</p>
            <p class="mb-8 max-w-2xl text-base text-gray-300">${escapeHtml(meta.description)}</p>
            <div class="flex flex-wrap gap-4">
              <a href="${contact}" class="inline-flex items-center gap-2 rounded bg-[#E0B04B] px-8 py-3 text-sm font-bold uppercase tracking-wider text-[#06122F]">
                ${lang === 'ar' ? 'احصل على تقدير التكلفة' : 'Get Your Estimate'}
              </a>
              <a href="${contact}" class="rounded border border-white/30 px-8 py-3 text-sm font-bold uppercase tracking-wider text-white">
                ${lang === 'ar' ? 'اتصل بنا' : 'Contact Us'}
              </a>
            </div>
            <nav aria-label="${lang === 'ar' ? 'روابط الصفحات' : 'Page links'}" class="mt-10 flex flex-wrap gap-3 text-sm">
              ${links.map(([href, label]) => `<a href="${href}" class="underline">${escapeHtml(label)}</a>`).join('')}
            </nav>
          </div>
        </section>
      </main>
    </div>`
}

function replaceRoot(html, inner) {
  const pattern = /<div id="root">[\s\S]*<\/div>(?=\s*(?:<script[\s\S]*?<\/script>\s*)*<\/body>)/
  if (!pattern.test(html)) {
    throw new Error('Could not replace the prerender root markup')
  }

  return html.replace(pattern, `<div id="root">${inner}\n    </div>`)
}

function applyPageHtml(template, lang, pagePath) {
  const meta = pageMeta(lang, pagePath)
  const canonical = canonicalUrl(lang, pagePath)
  let html = template

  html = html.replace(/<html[^>]*>/, `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">`)
  html = html.replace(/\s*<link rel="alternate" hreflang="[^"]+" href="[^"]+"\s*\/?>/g, '')
  html = upsertTag(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
  html = upsertTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeHtml(meta.description)}" />`)
  html = upsertTag(html, /<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="index, follow" />`)
  html = upsertTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`)
  html = upsertTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeHtml(meta.title)}" />`)
  html = upsertTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeHtml(meta.description)}" />`)
  html = upsertTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`)
  html = upsertTag(html, /<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`)
  html = upsertTag(html, /<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`)
  html = html.replace('</head>', `    ${hreflangTags(pagePath)}\n    ${jsonLd(lang, pagePath, meta)}\n  </head>`)
  html = replaceRoot(html, staticBody(lang, pagePath, meta))

  return html
}

function sitemapXml() {
  const urls = []

  for (const pagePath of allPaths()) {
    for (const lang of LANGUAGES) {
      urls.push(`  <url>
    <loc>${canonicalUrl(lang, pagePath)}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${canonicalUrl('en', pagePath)}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${canonicalUrl('ar', pagePath)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${canonicalUrl('en', pagePath)}" />
  </url>`)
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
}

function preferredLanguageScript() {
  return `(() => {
        const stored = localStorage.getItem('shifaway-lang')
        const language = stored || navigator.languages?.[0] || navigator.language || 'en'
        return language.toLowerCase().startsWith('ar') ? 'ar' : 'en'
      })()`
}

function redirectHtml(pagePath) {
  const enUrl = pagePath === '/' ? '/en/' : `/en${pagePath}`
  const arUrl = pagePath === '/' ? '/ar/' : `/ar${pagePath}`

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, follow" />
    <title>Redirecting | Shifaway</title>
    <link rel="canonical" href="${canonicalUrl('en', pagePath)}" />
    <script>
      const lang = ${preferredLanguageScript()}
      const target = (lang === 'ar' ? '${arUrl}' : '${enUrl}') + location.search + location.hash
      location.replace(target)
    </script>
  </head>
  <body>
    <p><a href="${enUrl}">Continue in English</a></p>
    <p><a href="${arUrl}">المتابعة بالعربية</a></p>
  </body>
</html>
`
}

function notFoundHtml() {
  const knownPaths = allPaths().filter((pagePath) => pagePath !== '/')

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, follow" />
    <title>Page Not Found | Shifaway</title>
    <link rel="canonical" href="${SITE_URL}/" />
    <script>
      const known = ${JSON.stringify(knownPaths)}
      const path = location.pathname.replace(/\\/$/, '') || '/'
      const lang = ${preferredLanguageScript()}
      if (known.includes(path)) {
        location.replace('/' + lang + path + location.search + location.hash)
      } else {
        const detail = path.match(/^\\/(en|ar)\\/(treatments|services|partners)\\/[^/]+$/)
        if (detail) {
          location.replace('/' + detail[1] + '/' + detail[2] + location.search + location.hash)
        } else if (path.startsWith('/ar')) {
          document.documentElement.lang = 'ar'
          document.documentElement.dir = 'rtl'
        }
      }
    </script>
    <style>
      body { margin: 0; font-family: ui-sans-serif, system-ui, sans-serif; background: #F5F5F5; color: #071B4A; }
      main { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 2rem; text-align: center; }
      a { color: #06122F; background: #E0B04B; padding: 0.75rem 1.5rem; border-radius: 0.25rem; text-decoration: none; font-weight: 700; }
      html[dir="rtl"] .copy-en, html[dir="ltr"] .copy-ar, html:not([dir="rtl"]) .copy-ar { display: none; }
    </style>
  </head>
  <body>
    <main>
      <div class="copy-en">
        <p>404</p>
        <h1>Page not found</h1>
        <p>The page you requested is not available.</p>
        <p><a href="/en/">Go to the English homepage</a></p>
        <p><a href="/ar/">الانتقال إلى الصفحة العربية</a></p>
      </div>
      <div class="copy-ar">
        <p>404</p>
        <h1>الصفحة غير موجودة</h1>
        <p>الصفحة التي طلبتها غير متاحة.</p>
        <p><a href="/ar/">العودة إلى الصفحة العربية</a></p>
        <p><a href="/en/">Go to the English homepage</a></p>
      </div>
    </main>
  </body>
</html>
`
}

async function writeRoute(lang, pagePath, html) {
  const relative = pagePath === '/' ? lang : path.join(lang, pagePath.slice(1))
  const dir = path.join(distDir, relative)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), html)
}

const template = await readFile(path.join(distDir, 'index.html'), 'utf8')

for (const lang of LANGUAGES) {
  for (const pagePath of allPaths()) {
    await writeRoute(lang, pagePath, applyPageHtml(template, lang, pagePath))
  }
}

for (const pagePath of allPaths()) {
  if (pagePath === '/') {
    continue
  }

  const dir = path.join(distDir, pagePath.slice(1))
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), redirectHtml(pagePath))
}

const sitemap = sitemapXml()
await writeFile(path.join(distDir, 'sitemap.xml'), sitemap)
await writeFile(path.join(rootDir, 'public', 'sitemap.xml'), sitemap)
await writeFile(path.join(distDir, '404.html'), notFoundHtml())
await writeFile(path.join(rootDir, 'public', '404.html'), notFoundHtml())

console.log(`Prerendered ${LANGUAGES.length * allPaths().length} localized routes`)
