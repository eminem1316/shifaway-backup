import './index.css'
import { detectPreferredLanguage, localePath, stripLocale } from './i18n/locale'

const rootElement = document.getElementById('root')
let appStarted = false

type WindowWithIdleCallback = Window &
  typeof globalThis & {
    requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number
  }

function migrateLegacyHashUrl() {
  const { hash, pathname, search } = window.location

  if (!hash.startsWith('#/')) {
    return false
  }

  const lang = detectPreferredLanguage()
  const legacyPath = hash.slice(1) || '/'
  const target = `${localePath(lang, legacyPath)}${search}`

  if (`${pathname}${hash}` !== target) {
    window.location.replace(target)
    return true
  }

  return false
}

function shouldStartImmediately() {
  const { path, lang } = stripLocale(window.location.pathname)
  return Boolean(lang && path !== '/')
}

async function startApp() {
  if (appStarted || !rootElement) {
    return
  }

  appStarted = true

  const [{ StrictMode, createElement }, { createRoot }, { i18nReady }, { default: App }] = await Promise.all([
    import('react'),
    import('react-dom/client'),
    import('./i18n'),
    import('./App.tsx'),
  ])

  await i18nReady

  createRoot(rootElement).render(createElement(StrictMode, null, createElement(App)))
}

if (!migrateLegacyHashUrl()) {
  if (shouldStartImmediately()) {
    void startApp()
  } else {
    const browserWindow = window as WindowWithIdleCallback
    const startFromLink = (event: MouseEvent) => {
      if (appStarted) {
        return
      }

      const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="/"]') : null

      if (!target) {
        return
      }

      event.preventDefault()
      window.history.pushState({}, '', target.getAttribute('href') || '/')
      void startApp()
    }

    document.addEventListener('click', startFromLink)

    if (browserWindow.requestIdleCallback) {
      browserWindow.requestIdleCallback(() => { void startApp() }, { timeout: 2500 })
    } else {
      window.setTimeout(() => { void startApp() }, 1500)
    }
  }
}
