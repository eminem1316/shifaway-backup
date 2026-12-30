import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { LANGUAGES, allPaths, canonicalUrl } from './seo-data.mjs'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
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

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`

await writeFile(path.join(rootDir, 'public', 'sitemap.xml'), sitemap)
