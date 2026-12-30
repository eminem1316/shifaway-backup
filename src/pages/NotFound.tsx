import { useTranslation } from 'react-i18next'
import LocaleLink from '../components/LocaleLink'

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#F5F5F5] px-4 py-20 text-center">
      <div className="max-w-xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#E0B04B]">{t('notFound.badge')}</p>
        <h1 className="mb-4 text-4xl font-bold text-[#071B4A] md:text-5xl">{t('notFound.title')}</h1>
        <p className="mb-8 text-[#06122F]/70">{t('notFound.text')}</p>
        <LocaleLink
          to="/"
          className="inline-flex items-center gap-2 rounded bg-[#E0B04B] px-8 py-3 text-sm font-bold uppercase tracking-wider text-[#06122F] hover:bg-[#C9972E]"
        >
          {t('common.backToHome')}
        </LocaleLink>
      </div>
    </div>
  )
}
