import { Navigate, useParams } from 'react-router-dom'
import { CareDetailPage } from '../components/DetailPages'
import { getLiveDetails } from '../data/getLiveDetails'
import { localePath } from '../i18n/locale'
import { useLocale } from '../i18n/useLocale'

export default function TreatmentDetail() {
  const { slug } = useParams()
  const lang = useLocale()
  const details = getLiveDetails(lang)
  const detail = slug ? details.treatmentDetails[slug as keyof typeof details.treatmentDetails] : undefined

  if (!detail) {
    return <Navigate to={localePath(lang, '/treatments')} replace />
  }

  return (
    <CareDetailPage
      detail={detail}
      backTo="/treatments"
      overviewTitle="Treatment Overview"
      featuresTitle="Treatment Features"
      bookingType="treatment"
    />
  )
}
