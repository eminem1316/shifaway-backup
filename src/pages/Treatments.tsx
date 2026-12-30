import LocaleLink from '../components/LocaleLink'
import { Award, ChevronRight, Microscope, Brain, Baby, HeartPulse, Ribbon, Bone, Scissors, Eye, Stethoscope, Smile, Syringe, Activity } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const treatments = [
  {
    icon: Microscope,
    key: 'stemCellTherapy',
    img: '/images/treatments/stem-cell-therapy-bengaluru-india.webp',
    path: '/treatments/stem-cell-therapy',
  },
  {
    icon: Brain,
    key: 'neurology',
    img: '/images/treatments/neurology-treatment-bengaluru-india.webp',
    path: '/treatments/neurology',
  },
  {
    icon: Baby,
    key: 'infertility',
    img: '/images/treatments/infertility-treatment-bengaluru-india.webp',
    path: '/treatments/infertility',
  },
  {
    icon: HeartPulse,
    key: 'cardiacCare',
    img: '/images/treatments/cardiac-treatment-bengaluru-india.webp',
    path: '/treatments/cardiac-care',
  },
  {
    icon: Ribbon,
    key: 'oncology',
    img: '/images/treatments/oncology-treatment-bengaluru-india.webp',
    path: '/treatments/oncology',
  },
  {
    icon: Bone,
    key: 'orthopedics',
    img: '/images/treatments/orthopedic-treatment-bengaluru-india.webp',
    path: '/treatments/orthopedics',
  },
  {
    icon: Activity,
    key: 'neuroSurgery',
    img: '/images/treatments/neurosurgery-treatment-bengaluru-india.webp',
    path: '/treatments/neuro-surgery',
  },
  {
    icon: Syringe,
    key: 'maternityIvf',
    img: '/images/treatments/ivf-maternity-treatment-bengaluru-india.webp',
    path: '/treatments/maternity-ivf',
  },
  {
    icon: Eye,
    key: 'ophthalmology',
    img: '/images/treatments/ophthalmology-treatment-bengaluru-india.webp',
    path: '/treatments/ophthalmology',
  },
  {
    icon: Scissors,
    key: 'cosmeticSurgery',
    img: '/images/treatments/cosmetic-surgery-bengaluru-india.webp',
    path: '/treatments/cosmetic-surgery',
  },
  {
    icon: Smile,
    key: 'dentalCare',
    img: '/images/treatments/dental-treatment-bengaluru-india.webp',
    path: '/treatments/dental-care',
  },
  {
    icon: Stethoscope,
    key: 'organTransplant',
    img: '/images/treatments/organ-transplant-bengaluru-india.webp',
    path: '/treatments/organ-transplant',
  },
  {
    icon: Activity,
    key: 'bariatricSurgery',
    img: '/images/treatments/bariatric-surgery-bengaluru-india.webp',
    path: '/treatments/bariatric-surgery',
  },
]

export default function Treatments() {
  const { t } = useTranslation()

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#071B4A] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-[#E0B04B]/20 border border-[#E0B04B]/40 rounded-full px-4 py-1.5 mb-6">
            <Award size={14} className="text-[#E0B04B]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#E0B04B]">{t('treatments.badge')}</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            {t('treatments.titleStart')} <span className="italic text-[#E0B04B]">{t('treatments.titleHighlight')}</span>
          </h1>
          <p className="text-[#D6D6D6] max-w-2xl mx-auto text-lg">
            {t('treatments.subtitle')}
          </p>
        </div>
      </section>

      {/* Treatment Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {treatments.map((treatment) => (
              <LocaleLink key={treatment.key} to={treatment.path} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-[#D6D6D6]/50">
                <div className="h-48 overflow-hidden bg-[#D6D6D6]">
                  <img
                    src={treatment.img}
                    alt={`${t(`treatments.items.${treatment.key}.title`)} coordination for international patients in Bengaluru`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://placehold.co/600x400/071B4A/E0B04B/png?text=${encodeURIComponent(t(`treatments.items.${treatment.key}.title`))}` }}
                  />
                </div>
                <div className="p-6">
                  <div className="bg-[#071B4A]/5 w-10 h-10 rounded-lg flex items-center justify-center mb-3">
                    <treatment.icon size={20} className="text-[#071B4A]" />
                  </div>
                  <h3 className="font-bold text-lg text-[#071B4A] group-hover:text-[#E0B04B] transition-colors mb-2">{t(`treatments.items.${treatment.key}.title`)}</h3>
                  <p className="text-[#06122F]/60 text-sm mb-4">{t(`treatments.items.${treatment.key}.desc`)}</p>
                  <span className="text-[#E0B04B] font-semibold text-sm inline-flex items-center gap-1">
                    {t('common.inquireNow')} <ChevronRight size={14} className="rtl:rotate-180" />
                  </span>
                </div>
              </LocaleLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
