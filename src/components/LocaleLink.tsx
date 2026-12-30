import { Link, type LinkProps } from 'react-router-dom'
import { localePath } from '../i18n/locale'
import { useLocale } from '../i18n/useLocale'

export default function LocaleLink({ to, ...props }: LinkProps) {
  const lang = useLocale()
  const localizedTo = typeof to === 'string' ? localePath(lang, to) : to

  return <Link to={localizedTo} {...props} />
}
