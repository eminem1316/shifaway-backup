import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import './App.css'
import LocaleLayout from './components/LocaleLayout'
import LanguageRedirect from './pages/LanguageRedirect'
import NotFound from './pages/NotFound'
import Seo from './seo/Seo'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'))
const Treatments = lazy(() => import('./pages/Treatments'))
const TreatmentDetail = lazy(() => import('./pages/TreatmentDetail'))
const Partners = lazy(() => import('./pages/Partners'))
const PartnerDetail = lazy(() => import('./pages/PartnerDetail'))
const Process = lazy(() => import('./pages/Process'))
const Contact = lazy(() => import('./pages/Contact'))
const Legal = lazy(() => import('./pages/Legal'))

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#F5F5F5] px-4 text-center text-[#071B4A]">
      <div>
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-[#E0B04B]/30 border-t-[#E0B04B]" />
        <p className="text-xs font-bold uppercase tracking-widest text-[#E0B04B]">
          {typeof window !== 'undefined' && window.location.pathname.startsWith('/ar') ? 'جارٍ التحميل' : 'Loading'}
        </p>
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <Seo />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<LanguageRedirect />} />
          <Route path="/about" element={<LanguageRedirect />} />
          <Route path="/services" element={<LanguageRedirect />} />
          <Route path="/services/:slug" element={<LanguageRedirect />} />
          <Route path="/treatments" element={<LanguageRedirect />} />
          <Route path="/treatments/:slug" element={<LanguageRedirect />} />
          <Route path="/partners" element={<LanguageRedirect />} />
          <Route path="/partners/:slug" element={<LanguageRedirect />} />
          <Route path="/process" element={<LanguageRedirect />} />
          <Route path="/contact" element={<LanguageRedirect />} />
          <Route path="/privacy-policy" element={<LanguageRedirect />} />
          <Route path="/terms-of-service" element={<LanguageRedirect />} />
          <Route path="/:lang" element={<LocaleLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:slug" element={<ServiceDetail />} />
            <Route path="treatments" element={<Treatments />} />
            <Route path="treatments/:slug" element={<TreatmentDetail />} />
            <Route path="partners" element={<Partners />} />
            <Route path="partners/:slug" element={<PartnerDetail />} />
            <Route path="process" element={<Process />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy-policy" element={<Legal type="privacy" />} />
            <Route path="terms-of-service" element={<Legal type="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route
            path="*"
            element={(
              <>
                <Seo notFound />
                <NotFound />
              </>
            )}
          />
        </Routes>
      </Suspense>
    </Router>
  )
}

export default App
