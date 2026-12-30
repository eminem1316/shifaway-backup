import { Navigate, useLocation } from 'react-router-dom'
import { detectPreferredLanguage, localePath, stripLocale } from '../i18n/locale'

export default function LanguageRedirect() {
  const location = useLocation()
  const lang = detectPreferredLanguage()
  const { path } = stripLocale(location.pathname)
  const target = `${localePath(lang, path)}${location.search}${location.hash}`

  return <Navigate to={target} replace />
}
