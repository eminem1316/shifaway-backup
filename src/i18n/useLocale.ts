import { useParams } from 'react-router-dom'
import { detectPreferredLanguage, isAppLanguage, type AppLanguage } from './locale'

export function useLocale(): AppLanguage {
  const { lang } = useParams()

  if (isAppLanguage(lang)) {
    return lang
  }

  return detectPreferredLanguage()
}
