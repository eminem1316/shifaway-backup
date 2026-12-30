# Shifaway

Shifaway is a medical tourism website for international patients travelling to Bengaluru, India. The site covers treatment coordination, hospital and hotel partners, travel support, and recovery stays.

Live site: [https://shifaway.com](https://shifaway.com)

## Features

- English and Arabic pages with locale-prefixed URLs (`/en/...` and `/ar/...`)
- Treatment, service, and partner detail pages
- Contact form that opens a WhatsApp enquiry
- Per-page titles, descriptions, canonical URLs, hreflang tags, and JSON-LD
- Static prerender of every localized route for GitHub Pages
- Sitemap, robots.txt, and a custom 404 page

## Tech stack

- React 18
- TypeScript
- Vite 6
- React Router
- i18next
- Tailwind CSS

## Requirements

- Node.js 20 or later
- npm

## Getting started

```bash
npm install
npm run dev
```

The development server runs at [http://127.0.0.1:5173](http://127.0.0.1:5173).

Open a localized URL such as:

- [http://127.0.0.1:5173/en](http://127.0.0.1:5173/en)
- [http://127.0.0.1:5173/ar](http://127.0.0.1:5173/ar)

Unprefixed paths such as `/about` redirect to the matching English or Arabic page.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Typecheck, build, and prerender all localized routes into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Site structure

| Path | Page |
| --- | --- |
| `/en`, `/ar` | Home |
| `/en/about`, `/ar/about` | About |
| `/en/services`, `/ar/services` | Services listing |
| `/en/services/:slug` | Service detail |
| `/en/treatments`, `/ar/treatments` | Treatments listing |
| `/en/treatments/:slug` | Treatment detail |
| `/en/partners`, `/ar/partners` | Partners listing |
| `/en/partners/:slug` | Partner detail |
| `/en/process`, `/ar/process` | Process |
| `/en/contact`, `/ar/contact` | Contact |
| `/en/privacy-policy`, `/ar/privacy-policy` | Privacy policy |
| `/en/terms-of-service`, `/ar/terms-of-service` | Terms of service |

## Production build

```bash
npm run build
```

The build writes a static site to `dist/`:

1. Vite compiles the React app
2. `scripts/prerender.mjs` writes an `index.html` for every English and Arabic route
3. Unprefixed paths get redirect pages
4. `sitemap.xml` and `404.html` are generated for GitHub Pages

## Deployment

The site is deployed to GitHub Pages with the custom domain `shifaway.com`.

Pushes to `main` run `.github/workflows/deploy-pages.yml`, which installs dependencies, builds the site, and publishes `dist/`.

GitHub Pages settings should use:

- Source: GitHub Actions
- Custom domain: `shifaway.com`
- HTTPS enabled

`public/CNAME` and `public/.nojekyll` are included so Pages serves the custom domain and the prerendered files correctly.

## Project layout

```text
src/                 React app, pages, i18n, and SEO helpers
public/              Static assets, CNAME, robots.txt, sitemap, 404 page
scripts/             Sitemap generation and route prerender
.github/workflows/   GitHub Pages deployment
```
