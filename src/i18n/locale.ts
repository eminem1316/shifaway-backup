export const SITE_URL = 'https://shifaway.com'
export const SUPPORTED_LANGUAGES = ['en', 'ar'] as const

export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[number]

export function isAppLanguage(value: string | null | undefined): value is AppLanguage {
  return value === 'en' || value === 'ar'
}

export function normalizeLanguage(language?: string | null): AppLanguage {
  return language?.toLowerCase().startsWith('ar') ? 'ar' : 'en'
}

export function stripLocale(pathname: string): { lang: AppLanguage | null; path: string } {
  const segments = pathname.split('/').filter(Boolean)
  const maybeLang = segments[0]

  if (isAppLanguage(maybeLang)) {
    const rest = segments.slice(1).join('/')
    return { lang: maybeLang, path: rest ? `/${rest}` : '/' }
  }

  return { lang: null, path: pathname.startsWith('/') ? pathname || '/' : `/${pathname}` }
}

export function localePath(lang: AppLanguage, path: string): string {
  if (!path || path === '/') {
    return `/${lang}`
  }

  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('mailto:') || path.startsWith('tel:')) {
    return path
  }

  const { lang: existingLang, path: stripped } = stripLocale(path.startsWith('/') ? path : `/${path}`)
  if (existingLang) {
    return stripped === '/' ? `/${existingLang}` : `/${existingLang}${stripped}`
  }

  return stripped === '/' ? `/${lang}` : `/${lang}${stripped}`
}

export function switchLocalePath(pathname: string, nextLang: AppLanguage): string {
  const { path } = stripLocale(pathname)
  return localePath(nextLang, path)
}

export function canonicalUrl(lang: AppLanguage, path: string): string {
  const localized = localePath(lang, path)
  return localized.endsWith('/') ? `${SITE_URL}${localized}` : `${SITE_URL}${localized}/`
}

export function detectPreferredLanguage(): AppLanguage {
  if (typeof window === 'undefined') {
    return 'en'
  }

  const fromPath = stripLocale(window.location.pathname).lang
  if (fromPath) {
    return fromPath
  }

  const storedLanguage = window.localStorage.getItem('shifaway-lang')
  if (storedLanguage) {
    return normalizeLanguage(storedLanguage)
  }

  return normalizeLanguage(window.navigator.languages?.[0] || window.navigator.language)
}
