import { getLiveDetails } from '../data/getLiveDetails'
import { liveDetails } from '../data/liveDetails'
import type { AppLanguage } from '../i18n/locale'
import { canonicalUrl } from '../i18n/locale'

type PageMeta = {
  title: string
  description: string
  h1: string
  intro: string
  canonical: string
  robots: string
}

const staticPages: Record<string, Record<AppLanguage, Omit<PageMeta, 'canonical' | 'robots'>>> = {
  '/': {
    en: {
      title: 'Medical Tourism in India | Premium Healthcare & Recovery | Shifaway',
      description: 'Plan your medical journey to Bengaluru, India with Shifaway. Access leading hospitals, specialist treatment coordination, luxury accommodation and personalised travel assistance.',
      h1: 'Luxury Medical Care, Thoughtfully Coordinated.',
      intro: 'Personalized treatment coordination, hospital access, and premium recovery support for international patients in Bengaluru.',
    },
    ar: {
      title: 'السياحة العلاجية في الهند | رعاية صحية فاخرة وتعافٍ | شفاواي',
      description: 'خطط لرحلتك العلاجية إلى بنغالورو في الهند مع شفاواي. وصول إلى مستشفيات رائدة، وتنسيق للعلاج التخصصي، وإقامة فاخرة، ومساعدة سفر مخصصة.',
      h1: 'رعاية طبية فاخرة، بتنسيق مدروس.',
      intro: 'تنسيق علاجي شخصي، ووصول إلى أفضل المستشفيات، ودعم تعافٍ متميّز للمرضى الدوليين في بنغالورو.',
    },
  },
  '/about': {
    en: {
      title: 'About Shifaway | Medical Travel Assistance',
      description: 'Learn how Shifaway helps international patients plan medical travel to Bengaluru, India, with hospital coordination, travel support and recovery stays.',
      h1: 'About Shifaway',
      intro: 'Bridging the gap between world-class Indian healthcare and global patients seeking hope, with the warmth of royal hospitality.',
    },
    ar: {
      title: 'عن شفاواي | المساعدة في السفر العلاجي',
      description: 'تعرّف على كيفية مساعدة شفاواي للمرضى الدوليين في التخطيط للسفر العلاجي إلى بنغالورو، مع تنسيق المستشفيات ودعم السفر وإقامات التعافي.',
      h1: 'عن شفاواي',
      intro: 'نربط بين الرعاية الصحية الهندية عالمية المستوى والمرضى الدوليين الباحثين عن الأمل، بدفء الضيافة الراقية.',
    },
  },
  '/services': {
    en: {
      title: 'Medical Travel Services in India | Shifaway',
      description: 'Shifaway coordinates medical travel services in India, including hospital access, airport transfers, accommodation, documentation and language support.',
      h1: 'Personalized Support Services.',
      intro: 'We manage every aspect of your medical travel experience — from hospital coordination and travel arrangements to luxury recovery accommodations and ongoing patient support.',
    },
    ar: {
      title: 'خدمات السفر العلاجي في الهند | شفاواي',
      description: 'تنسّق شفاواي خدمات السفر العلاجي في الهند، بما في ذلك الوصول إلى المستشفيات وانتقالات المطار والإقامة والمستندات والدعم اللغوي.',
      h1: 'دعم متخصص وشخصي.',
      intro: 'ندير كل جانب من رحلتك الطبية — من التنسيق مع المستشفيات وترتيبات السفر إلى إقامات التعافي الفاخرة والمتابعة المستمرة.',
    },
  },
  '/treatments': {
    en: {
      title: 'Medical Treatments in India | Shifaway',
      description: 'Explore medical treatment coordination in India with Shifaway, including oncology, cardiac care, IVF, orthopedics, neurology and other specialist pathways.',
      h1: 'Medical Treatments.',
      intro: "Access to India's finest medical specialists and advanced procedures across a wide range of specialties.",
    },
    ar: {
      title: 'العلاجات الطبية في الهند | شفاواي',
      description: 'استكشف تنسيق العلاجات الطبية في الهند مع شفاواي، بما في ذلك الأورام ورعاية القلب وأطفال الأنابيب وجراحة العظام وطب الأعصاب.',
      h1: 'العلاجات الطبية.',
      intro: 'وصول إلى نخبة الأطباء المتخصصين في الهند والإجراءات الطبية المتقدمة في مجموعة واسعة من التخصصات.',
    },
  },
  '/partners': {
    en: {
      title: 'Partner Hospitals in Bengaluru | Shifaway',
      description: 'See the Bengaluru hospital and hospitality partners Shifaway works with to coordinate treatment access and recovery stays for international patients.',
      h1: 'Our Partners.',
      intro: 'An exclusive ecosystem of medical institutions and hospitality brands supporting treatment and recovery in Bengaluru.',
    },
    ar: {
      title: 'المستشفيات الشريكة في بنغالورو | شفاواي',
      description: 'اطّلع على شركاء المستشفيات والضيافة في بنغالورو الذين تعمل معهم شفاواي لتنسيق الوصول إلى العلاج وإقامات التعافي للمرضى الدوليين.',
      h1: 'شركاؤنا',
      intro: 'شبكة مختارة من المؤسسات الطبية وعلامات الضيافة لدعم العلاج والتعافي في بنغالورو.',
    },
  },
  '/process': {
    en: {
      title: 'How Medical Tourism in India Works | Shifaway',
      description: 'Understand the Shifaway process for medical tourism in India, from the first enquiry and medical records review to travel, treatment coordination and recovery.',
      h1: 'How We Coordinate Your Care.',
      intro: 'A step-by-step path from consultation and travel planning to hospital coordination, recovery support and return home.',
    },
    ar: {
      title: 'كيف تعمل السياحة العلاجية في الهند | شفاواي',
      description: 'تعرّف على آلية عمل شفاواي في السياحة العلاجية بالهند، من الاستفسار الأول ومراجعة التقارير الطبية إلى السفر وتنسيق العلاج والتعافي.',
      h1: 'كيف ننسّق رعايتك.',
      intro: 'مسار واضح من الاستشارة وتخطيط السفر إلى تنسيق المستشفى ودعم التعافي والعودة إلى الوطن.',
    },
  },
  '/contact': {
    en: {
      title: 'Contact Shifaway | Medical Travel Assistance',
      description: 'Contact Shifaway to request a medical travel estimate, share reports for coordination, or speak with the care team about treatment in Bengaluru, India.',
      h1: 'Begin Your Healing Journey',
      intro: 'Reach the Shifaway care coordination team for treatment planning, hospital coordination, travel assistance and recovery support.',
    },
    ar: {
      title: 'اتصل بشفاواي | المساعدة في السفر العلاجي',
      description: 'تواصل مع شفاواي لطلب تقدير تكلفة السفر العلاجي، أو مشاركة التقارير للتنسيق، أو التحدث مع فريق الرعاية حول العلاج في بنغالورو.',
      h1: 'ابدأ رحلة الشفاء',
      intro: 'تواصل مع فريق تنسيق الرعاية في شفاواي لتخطيط العلاج وتنسيق المستشفى ومساعدة السفر ودعم التعافي.',
    },
  },
  '/privacy-policy': {
    en: {
      title: 'Privacy Policy | Shifaway',
      description: 'Read how Shifaway collects, uses and protects personal and medical travel information shared by patients and companions.',
      h1: 'Privacy Policy.',
      intro: 'How Shifaway handles personal information for medical tourism facilitation services.',
    },
    ar: {
      title: 'سياسة الخصوصية | شفاواي',
      description: 'اطّلع على كيفية جمع شفاواي لمعلومات السفر العلاجي الشخصية والطبية واستخدامها وحمايتها.',
      h1: 'سياسة الخصوصية.',
      intro: 'كيف تتعامل شفاواي مع المعلومات الشخصية لخدمات تيسير السياحة العلاجية.',
    },
  },
  '/terms-of-service': {
    en: {
      title: 'Terms of Service | Shifaway',
      description: 'Review the terms that apply when using the Shifaway website and medical travel facilitation services.',
      h1: 'Terms of Service.',
      intro: 'Terms that apply to the Shifaway website and facilitation services.',
    },
    ar: {
      title: 'شروط الخدمة | شفاواي',
      description: 'راجع الشروط التي تنطبق عند استخدام موقع شفاواي وخدمات تيسير السفر العلاجي.',
      h1: 'شروط الخدمة.',
      intro: 'الشروط التي تنطبق على موقع شفاواي وخدمات التيسير.',
    },
  },
}

const treatmentSeo: Record<string, { en: string; ar: string }> = {
  'stem-cell-therapy': { en: 'Stem Cell Therapy in India', ar: 'العلاج بالخلايا الجذعية في الهند' },
  neurology: { en: 'Neurology Treatment in India', ar: 'علاج الأعصاب في الهند' },
  infertility: { en: 'Infertility Treatment in India', ar: 'علاج العقم في الهند' },
  'cardiac-care': { en: 'Heart Treatment in India', ar: 'علاج القلب في الهند' },
  oncology: { en: 'Cancer Treatment in India', ar: 'علاج السرطان في الهند' },
  orthopedics: { en: 'Orthopedic Treatment in India', ar: 'علاج العظام في الهند' },
  'neuro-surgery': { en: 'Neurosurgery Treatment in India', ar: 'جراحة الأعصاب في الهند' },
  'maternity-ivf': { en: 'IVF Treatment in India', ar: 'علاج أطفال الأنابيب في الهند' },
  ophthalmology: { en: 'Eye Treatment in India', ar: 'علاج العيون في الهند' },
  'cosmetic-surgery': { en: 'Cosmetic Surgery in India', ar: 'الجراحة التجميلية في الهند' },
  'dental-care': { en: 'Dental Treatment in India', ar: 'علاج الأسنان في الهند' },
  'organ-transplant': { en: 'Organ Transplant in India', ar: 'زراعة الأعضاء في الهند' },
  'bariatric-surgery': { en: 'Bariatric Surgery in India', ar: 'جراحة السمنة في الهند' },
}

const serviceSeo: Record<string, { en: string; ar: string; nameAr: string }> = {
  travel: { en: 'Medical Travel Arrangements in India', ar: 'ترتيبات السفر العلاجي في الهند', nameAr: 'السفر' },
  'luxury-transport': { en: 'Airport Transfers for International Patients', ar: 'انتقالات المطار للمرضى الدوليين', nameAr: 'تنقلات فاخرة' },
  accommodation: { en: 'Medical Accommodation in Bengaluru', ar: 'الإقامة العلاجية في بنغالورو', nameAr: 'الإقامة' },
  'attestation-apostille': { en: 'Medical Document Attestation for India', ar: 'تصديق المستندات الطبية للهند', nameAr: 'التصديق والأبوستيل' },
  'language-support': { en: 'Medical Interpreter Services in India', ar: 'خدمات الترجمة الطبية في الهند', nameAr: 'دعم لغوي' },
  'leisure-tours': { en: 'Companion Tours During Medical Recovery', ar: 'جولات للمرافقين أثناء التعافي', nameAr: 'الترفيه والجولات' },
}

const treatmentNamesAr: Record<string, string> = {
  'stem-cell-therapy': 'العلاج بالخلايا الجذعية',
  neurology: 'طب الأعصاب',
  infertility: 'علاج العقم',
  'cardiac-care': 'رعاية القلب',
  oncology: 'الأورام',
  orthopedics: 'جراحة العظام',
  'neuro-surgery': 'جراحة الأعصاب',
  'maternity-ivf': 'أطفال الأنابيب والأمومة',
  ophthalmology: 'طب العيون',
  'cosmetic-surgery': 'الجراحة التجميلية',
  'dental-care': 'العناية بالأسنان',
  'organ-transplant': 'زراعة الأعضاء',
  'bariatric-surgery': 'جراحة السمنة',
}

export function getPageMeta(lang: AppLanguage, path: string, notFound = false): PageMeta {
  if (notFound) {
    return {
      title: lang === 'ar' ? 'الصفحة غير موجودة | شفاواي' : 'Page Not Found | Shifaway',
      description: lang === 'ar' ? 'الصفحة المطلوبة غير موجودة على موقع شفاواي.' : 'The requested page could not be found on the Shifaway website.',
      h1: lang === 'ar' ? 'الصفحة غير موجودة' : 'Page not found',
      intro: lang === 'ar' ? 'تحقق من الرابط أو عد إلى الصفحة الرئيسية.' : 'Check the link or return to the homepage.',
      canonical: canonicalUrl(lang, '/'),
      robots: 'noindex, follow',
    }
  }

  const staticMeta = staticPages[path]?.[lang]
  if (staticMeta) {
    return { ...staticMeta, canonical: canonicalUrl(lang, path), robots: 'index, follow' }
  }

  const treatmentMatch = path.match(/^\/treatments\/([^/]+)$/)
  if (treatmentMatch) {
    const slug = treatmentMatch[1]
    const detail = getLiveDetails(lang).treatmentDetails[slug as keyof typeof liveDetails.treatmentDetails]
    const seo = treatmentSeo[slug]
    if (detail && seo) {
      const name = lang === 'ar' ? treatmentNamesAr[slug] : detail.title
      return {
        title: `${seo[lang]} | ${lang === 'ar' ? 'شفاواي' : 'Shifaway'}`,
        description: lang === 'ar'
          ? `تنسّق شفاواي مسار ${name} في بنغالورو للمرضى الدوليين، بما في ذلك مراجعة التقارير والتنسيق مع المستشفى والسفر والإقامة.`
          : `Shifaway coordinates ${detail.title.toLowerCase()} pathways in Bengaluru for international patients, including report review, hospital coordination, travel and recovery stays.`,
        h1: name,
        intro: detail.overview,
        canonical: canonicalUrl(lang, path),
        robots: 'index, follow',
      }
    }
  }

  const serviceMatch = path.match(/^\/services\/([^/]+)$/)
  if (serviceMatch) {
    const slug = serviceMatch[1]
    const detail = getLiveDetails(lang).serviceDetails[slug as keyof typeof liveDetails.serviceDetails]
    const seo = serviceSeo[slug]
    if (detail && seo) {
      const name = lang === 'ar' ? seo.nameAr : detail.title
      return {
        title: `${seo[lang]} | ${lang === 'ar' ? 'شفاواي' : 'Shifaway'}`,
        description: lang === 'ar'
          ? `خدمة ${name} من شفاواي لدعم المرضى الدوليين أثناء السفر العلاجي إلى بنغالورو.`
          : `Shifaway ${detail.title.toLowerCase()} support for international patients travelling to Bengaluru for medical care.`,
        h1: name,
        intro: detail.overview,
        canonical: canonicalUrl(lang, path),
        robots: 'index, follow',
      }
    }
  }

  const partnerMatch = path.match(/^\/partners\/([^/]+)$/)
  if (partnerMatch) {
    const slug = partnerMatch[1]
    const detail = getLiveDetails(lang).partnerDetails[slug as keyof typeof liveDetails.partnerDetails]
    if (detail) {
      return {
        title: lang === 'ar' ? `${detail.name} بنغالورو | شريك شفاواي` : `${detail.name} Bengaluru | Shifaway Partner`,
        description: lang === 'ar'
          ? `تعرّف على ${detail.name} كشريك ضمن شبكة شفاواي لتنسيق العلاج أو إقامة التعافي في بنغالورو.`
          : `Learn about ${detail.name} as a Shifaway partner for treatment access or recovery stays in Bengaluru.`,
        h1: detail.name,
        intro: detail.intro,
        canonical: canonicalUrl(lang, path),
        robots: 'index, follow',
      }
    }
  }

  return getPageMeta(lang, '/', true)
}

export function breadcrumbItems(lang: AppLanguage, path: string) {
  const items = [{ name: lang === 'ar' ? 'الرئيسية' : 'Home', path: '/' }]

  if (path === '/') {
    return items
  }

  const segments = path.split('/').filter(Boolean)
  if (segments[0] === 'treatments') {
    items.push({ name: lang === 'ar' ? 'العلاجات' : 'Treatments', path: '/treatments' })
  } else if (segments[0] === 'services') {
    items.push({ name: lang === 'ar' ? 'الخدمات' : 'Services', path: '/services' })
  } else if (segments[0] === 'partners') {
    items.push({ name: lang === 'ar' ? 'الشركاء' : 'Partners', path: '/partners' })
  }

  if (segments.length === 1) {
    const labels: Record<string, { en: string; ar: string }> = {
      about: { en: 'About', ar: 'من نحن' },
      services: { en: 'Services', ar: 'الخدمات' },
      treatments: { en: 'Treatments', ar: 'العلاجات' },
      partners: { en: 'Partners', ar: 'الشركاء' },
      process: { en: 'Our Process', ar: 'آلية العمل' },
      contact: { en: 'Contact', ar: 'اتصل بنا' },
      'privacy-policy': { en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
      'terms-of-service': { en: 'Terms of Service', ar: 'شروط الخدمة' },
    }
    const label = labels[segments[0]]
    if (label) {
      items.push({ name: label[lang], path })
    }
    return items
  }

  const meta = getPageMeta(lang, path)
  items.push({ name: meta.h1, path })
  return items
}
