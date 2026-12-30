import { Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import { changeLanguage } from '../i18n'
import { switchLocalePath } from '../i18n/locale'
import { useLocale } from '../i18n/useLocale'

const languages = [
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'ع' },
] as const

export default function LanguageSwitcher() {
  const { t } = useTranslation()
  const currentLanguage = useLocale()
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-[#E0B04B]/40 bg-white/10 p-1" aria-label={t('language.label')}>
      <Languages size={14} className="text-[#E0B04B] mx-1" />
      {languages.map((language) => {
        const active = currentLanguage === language.code

        return (
          <button
            key={language.code}
            type="button"
            aria-pressed={active}
            onClick={() => {
              void changeLanguage(language.code)
              navigate(`${switchLocalePath(location.pathname, language.code)}${location.search}${location.hash}`)
            }}
            className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
              active
                ? 'bg-[#E0B04B] text-[#06122F]'
                : 'text-white hover:bg-white/10 hover:text-[#E0B04B]'
            }`}
          >
            {language.label}
          </button>
        )
      })}
    </div>
  )
}
