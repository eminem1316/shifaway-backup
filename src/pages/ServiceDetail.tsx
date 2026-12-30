import { Navigate, useParams } from 'react-router-dom'
import { CareDetailPage } from '../components/DetailPages'
import { getLiveDetails } from '../data/getLiveDetails'
import { serviceImages } from '../data/serviceImages'
import { localePath } from '../i18n/locale'
import { useLocale } from '../i18n/useLocale'

export default function ServiceDetail() {
  const { slug } = useParams()
  const lang = useLocale()
  const details = getLiveDetails(lang)
  const detail = slug ? details.serviceDetails[slug as keyof typeof details.serviceDetails] : undefined

  if (!detail) {
    return <Navigate to={localePath(lang, '/services')} replace />
  }

  return (
    <CareDetailPage
      detail={detail}
      backTo="/services"
      overviewTitle="Service Overview"
      featuresTitle="Service Features"
      bookingType="service"
      imageSrc={slug ? serviceImages[slug as keyof typeof serviceImages] : undefined}
    />
  )
}
