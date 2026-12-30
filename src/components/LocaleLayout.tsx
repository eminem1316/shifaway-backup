import { Suspense, lazy, useEffect, useState } from 'react'
import { Outlet, useParams } from 'react-router-dom'
import { changeLanguage } from '../i18n'
import { isAppLanguage } from '../i18n/locale'
import { useDirection } from '../i18n/useDirection'
import Navbar from './Navbar'
import ScrollToTop from './ScrollToTop'
import NotFound from '../pages/NotFound'

const Footer = lazy(() => import('./Footer'))

type WindowWithIdleCallback = Window &
  typeof globalThis & {
    requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number
    cancelIdleCallback?: (id: number) => void
  }

function DeferredFooter() {
  const [showFooter, setShowFooter] = useState(false)

  useEffect(() => {
    const browserWindow = window as WindowWithIdleCallback

    if (browserWindow.requestIdleCallback && browserWindow.cancelIdleCallback) {
      const id = browserWindow.requestIdleCallback(() => setShowFooter(true), { timeout: 2000 })

      return () => browserWindow.cancelIdleCallback?.(id)
    }

    const id = window.setTimeout(() => setShowFooter(true), 500)

    return () => window.clearTimeout(id)
  }, [])

  if (!showFooter) {
    return null
  }

  return (
    <Suspense fallback={null}>
      <Footer />
    </Suspense>
  )
}

export default function LocaleLayout() {
  const { lang } = useParams()
  useDirection()

  useEffect(() => {
    if (isAppLanguage(lang)) {
      void changeLanguage(lang)
    }
  }, [lang])

  if (!isAppLanguage(lang)) {
    return <NotFound />
  }

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white pb-20 lg:pb-0">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <DeferredFooter />
      </div>
    </>
  )
}
