import type { AppLanguage } from '../i18n/locale'
import { liveDetails } from './liveDetails'
import { liveDetailsAr } from './liveDetails.ar'

export function getLiveDetails(lang: AppLanguage) {
  return lang === 'ar' ? liveDetailsAr : liveDetails
}
