import type { DepartmentContent, DepartmentExtras } from './types'

/** Texts that differ from the dental template when the blocks are reused in the other departments. */
interface Override {
  warranty: string
  s1: string
  s3: [string, string]
  why2: string
  why3: string
  guideNote: string
  guideCta: string
}

const OVERRIDES: Record<string, Override> = {
  ar: {
    warranty: 'حسب نوع العلاج وشهادة الضمان الرسمية',
    s1: 'أرسل صورك أو تقاريرك الطبية عبر واتساب ونعطيك تقييماً مبدئياً.',
    s3: ['الفحص والتخطيط', 'نفحصك في العيادة ونتفق معك على خطة العلاج قبل البدء.'],
    why2: 'شهادة ضمان طبي رسمية مكتوبة، تحدد نطاق الضمان ومدته حسب نوع العلاج.',
    why3: 'ضيافة VIP وتنسيق لوجستي متكامل: استقبال ومواصلات وإقامة حسب الباقة.',
    guideNote: "لست متأكداً؟ أرسل صورك عبر واتساب وسيقترح عليك فريقنا الأنسب بعد التقييم المبدئي.",
    guideCta: "أرسل صورك عبر واتساب",
  },
  en: {
    warranty: 'Depends on the treatment, per the official guarantee certificate',
    s1: 'Send your photos or medical reports via WhatsApp and we give you a preliminary assessment.',
    s3: ['Examination and planning', 'We examine you at the clinic and agree the treatment plan with you before starting.'],
    why2: 'An official written medical guarantee certificate stating the scope and period of cover for your treatment.',
    why3: 'VIP hospitality and full logistics coordination: reception, transport and stay according to your package.',
    guideNote: "Not sure? Send your photos via WhatsApp and our team will suggest the most suitable option after a preliminary assessment.",
    guideCta: "Send your photos via WhatsApp",
  },
  es: {
    warranty: 'Según el tratamiento, conforme al certificado oficial de garantía',
    s1: 'Envíe sus fotos o informes médicos por WhatsApp y le damos una valoración preliminar.',
    s3: ['Exploración y planificación', 'Le examinamos en la clínica y acordamos con usted el plan de tratamiento antes de empezar.'],
    why2: 'Certificado oficial de garantía médica por escrito, con el alcance y el periodo de cobertura según su tratamiento.',
    why3: 'Hospitalidad VIP y coordinación logística completa: recepción, traslados y alojamiento según su paquete.',
    guideNote: "¿No estás seguro? Envía tus fotos por WhatsApp y nuestro equipo te sugerirá la opción más adecuada tras una evaluación preliminar.",
    guideCta: "Envía tus fotos por WhatsApp",
  },
  tr: {
    warranty: 'Tedaviye göre, resmî garanti belgesi uyarınca',
    s1: 'Fotoğraflarınızı veya tıbbi raporlarınızı WhatsApp ile gönderin, ön değerlendirmemizi paylaşalım.',
    s3: ['Muayene ve planlama', 'Sizi klinikte muayene eder, başlamadan önce tedavi planını sizinle birlikte kararlaştırırız.'],
    why2: 'Tedavinize göre garanti kapsamını ve süresini belirten, yazılı resmî tıbbi garanti belgesi.',
    why3: 'VIP ağırlama ve eksiksiz lojistik koordinasyon: karşılama, transfer ve konaklama, paketinize göre.',
    guideNote: "Emin değil misiniz? Fotoğraflarınızı WhatsApp’tan gönderin; ekibimiz ön değerlendirmenin ardından size en uygun seçeneği önersin.",
    guideCta: "Fotoğraflarınızı WhatsApp’tan gönderin",
  },
  fr: {
    warranty: 'Selon le traitement, conformément au certificat officiel de garantie',
    s1: 'Envoyez vos photos ou vos comptes rendus médicaux par WhatsApp et nous vous donnons une évaluation préliminaire.',
    s3: ['Examen et planification', 'Nous vous examinons à la clinique et convenons avec vous du plan de traitement avant de commencer.'],
    why2: 'Un certificat officiel de garantie médicale écrit, précisant l’étendue et la durée de la couverture selon votre traitement.',
    why3: 'Hospitalité VIP et coordination logistique complète : accueil, transferts et séjour selon votre forfait.',
    guideNote: "Vous hésitez ? Envoyez vos photos par WhatsApp et notre équipe vous proposera l’option la plus adaptée après une évaluation préliminaire.",
    guideCta: "Envoyez vos photos par WhatsApp",
  },
  de: {
    warranty: 'Je nach Behandlung, gemäß offiziellem Garantiezertifikat',
    s1: 'Senden Sie Ihre Fotos oder Arztberichte per WhatsApp, und wir geben Ihnen eine erste Einschätzung.',
    s3: ['Untersuchung und Planung', 'Wir untersuchen Sie in der Klinik und stimmen den Behandlungsplan vor Beginn mit Ihnen ab.'],
    why2: 'Ein offizielles, schriftliches medizinisches Garantiezertifikat mit Umfang und Dauer der Garantie je nach Behandlung.',
    why3: 'VIP-Gastfreundschaft und umfassende Logistik: Empfang, Transfers und Unterkunft je nach Paket.',
    guideNote: "Nicht sicher? Senden Sie uns Ihre Fotos per WhatsApp – unser Team empfiehlt Ihnen nach einer ersten Einschätzung die passende Option.",
    guideCta: "Fotos per WhatsApp senden",
  },
  it: {
    warranty: 'In base al trattamento, secondo il certificato ufficiale di garanzia',
    s1: 'Inviate le vostre foto o i referti medici su WhatsApp e vi diamo una valutazione preliminare.',
    s3: ['Visita e pianificazione', 'Vi visitiamo in clinica e concordiamo con voi il piano di trattamento prima di iniziare.'],
    why2: 'Certificato ufficiale di garanzia medica scritto, con ambito e durata della copertura in base al trattamento.',
    why3: 'Ospitalità VIP e coordinamento logistico completo: accoglienza, trasferimenti e soggiorno secondo il pacchetto.',
    guideNote: "Non sei sicuro? Invia le tue foto su WhatsApp e il nostro team ti suggerirà l’opzione più adatta dopo una valutazione preliminare.",
    guideCta: "Invia le tue foto su WhatsApp",
  },
  ru: {
    warranty: 'В зависимости от лечения, согласно официальному гарантийному сертификату',
    s1: 'Отправьте фото или медицинские заключения в WhatsApp, и мы дадим предварительную оценку.',
    s3: ['Осмотр и планирование', 'Мы осматриваем вас в клинике и согласуем с вами план лечения до его начала.'],
    why2: 'Официальный письменный сертификат медицинской гарантии с указанием объёма и срока покрытия в зависимости от лечения.',
    why3: 'VIP-гостеприимство и полная организация логистики: встреча, трансферы и проживание в соответствии с пакетом.',
    guideNote: "Не уверены? Отправьте фото в WhatsApp — после предварительной оценки наша команда предложит наиболее подходящий вариант.",
    guideCta: "Отправить фото в WhatsApp",
  },
  pl: {
    warranty: 'W zależności od leczenia, zgodnie z oficjalnym certyfikatem gwarancji',
    s1: 'Prześlij zdjęcia lub dokumentację medyczną przez WhatsApp, a przekażemy wstępną ocenę.',
    s3: ['Badanie i planowanie', 'Badamy Cię w klinice i uzgadniamy z Tobą plan leczenia przed rozpoczęciem.'],
    why2: 'Oficjalny pisemny certyfikat gwarancji medycznej, określający zakres i okres ochrony zależnie od leczenia.',
    why3: 'Gościnność VIP i pełna koordynacja logistyczna: powitanie, transfery i zakwaterowanie zgodnie z pakietem.',
    guideNote: "Nie jesteś pewien? Wyślij zdjęcia przez WhatsApp, a nasz zespół zaproponuje najlepszą opcję po wstępnej ocenie.",
    guideCta: "Wyślij zdjęcia przez WhatsApp",
  },
}

export type CommonExtras = Pick<DepartmentExtras, 'packages' | 'journey' | 'why'>

/** Reuse the dental template's packages / journey / why-us in the other departments, with dental-specific wording replaced. */
export function applyCommonExtras(code: string, departments: Record<string, DepartmentContent>): void {
  const base = departments.dental?.extras
  const o = OVERRIDES[code === 'deCH' ? 'de' : code]
  if (!base || !o) return
  const common: CommonExtras = {
    packages: { ...base.packages, plans: base.packages.plans.map((p) => ({ ...p, cells: p.cells.map((c, i) => (i === 3 ? o.warranty : c)) })) },
    journey: { ...base.journey, steps: base.journey.steps.map((s, i) => (i === 0 ? { ...s, text: o.s1 } : i === 2 ? { title: o.s3[0], text: o.s3[1] } : s)) },
    why: { ...base.why, items: base.why.items.map((t, i) => (i === 1 ? o.why2 : i === 2 ? o.why3 : t)) },
  }
  for (const [slug, d] of Object.entries(departments)) {
    if (slug === 'dental' || d.extras) continue
    if (d.own) {
      d.extras = {
        servicesHeading: base.servicesHeading,
        serviceBlurbs: d.own.serviceBlurbs,
        guide: { heading: base.guide.heading, rows: d.own.guideRows, note: o.guideNote, noteCta: o.guideCta },
        ...common,
        faq: { heading: base.faq.heading, items: d.own.faqItems },
        cta: base.cta,
      }
    } else d.common = common
  }
}
