import { useTranslation } from 'react-i18next'
import LocaleLink from '../components/LocaleLink'
import { ArrowLeft, FileText } from 'lucide-react'

type LegalPageProps = {
  type: 'privacy' | 'terms'
}

function renderBody(body: string) {
  const parts = body.split(/(\+91 99868 79931|\+91 8892536694)/g)

  return parts.map((part) => {
    if (part === '+91 99868 79931') {
      return <a key={part} href="tel:+919986879931" dir="ltr" className="font-medium text-[#071B4A] transition-colors hover:text-[#E0B04B]">{part}</a>
    }

    if (part === '+91 8892536694') {
      return <a key={part} href="tel:+918892536694" dir="ltr" className="font-medium text-[#071B4A] transition-colors hover:text-[#E0B04B]">{part}</a>
    }

    return part
  })
}

export default function Legal({ type }: LegalPageProps) {
  const { t } = useTranslation()
  const sections = t(`legal.${type}.sections`, { returnObjects: true }) as Array<{ title: string; body: string }>

  return (
    <div className="bg-[#F5F5F5] text-[#071B4A]">
      <section className="bg-[#071B4A] px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <LocaleLink to="/" className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70 transition-colors hover:text-[#E0B04B]">
            <ArrowLeft size={16} className="rtl:rotate-180" />
            {t('common.backToHome')}
          </LocaleLink>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E0B04B]/40 bg-[#E0B04B]/20 px-4 py-1.5">
            <FileText size={14} className="text-[#E0B04B]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#E0B04B]">{t('legal.badge')}</span>
          </div>
          <h1 className="mb-4 text-5xl font-bold md:text-6xl">
            {t(`legal.${type}.titleStart`)} <span className="italic text-[#E0B04B]">{t(`legal.${type}.titleHighlight`)}</span>
          </h1>
          <p className="text-white/70">{t('legal.updated')}</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-[#D6D6D6]/50 bg-white p-8 shadow-sm md:p-10">
          <div className="space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-xl font-bold">{section.title}</h2>
                <p className="leading-relaxed text-[#06122F]/70">{renderBody(section.body)}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
