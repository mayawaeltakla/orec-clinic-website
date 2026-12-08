/**
 * Language-independent registry of departments / groups / sub-services.
 * Drives routing, generateStaticParams, image lookup and page numbering.
 * Translated text lives in ./content/<lang>/*.json — keyed by the slugs here.
 */

export interface SubServiceDef {
  slug: string
  /** Latin/English name shown as secondary line (dir=ltr) */
  en: string
  icon: string
  image?: string
  /** Two images shown side by side under the hero (first at the start side: right in RTL) */
  gallery?: [string, string]
  /** Cosmetic surgery only — group slug this service belongs to */
  group?: 'face' | 'body' | 'intimate'
}

export interface GroupDef {
  slug: 'face' | 'body' | 'intimate'
  en: string
  icon: string
  /** Optional 16:9 poster shown under the group header */
  image?: string
}

export interface DepartmentDef {
  /** URL slug: /services/<slug> */
  slug: 'dental' | 'cosmetic' | 'hair' | 'bariatric'
  /** Matches dict.services.categories[].id (image + existing dictionary lookup) */
  id: 'dental' | 'cosmetic' | 'hair' | 'obesity'
  num: string
  code: string
  en: string
  icon: string
  image: string
  groups?: GroupDef[]
  services: SubServiceDef[]
}

export const DEPARTMENTS: DepartmentDef[] = [
  {
    slug: 'dental',
    id: 'dental',
    num: '01',
    code: 'DENTAL',
    en: 'Dental Care & Aesthetics',
    icon: '🦷',
    image: '/services/dental.jpg',
    services: [
      { slug: 'dental-implants', image: '/services/dental/dental-implants.jpg', gallery: ['/services/dental/dental-implants-1.jpg', '/services/dental/dental-implants-2.jpg'], en: 'Dental Implants', icon: '🦷' },
      { slug: 'hollywood-smile', image: '/services/dental/hollywood-smile.jpg', gallery: ['/services/dental/hollywood-smile-1.jpg', '/services/dental/hollywood-smile-2.jpg'], en: 'Hollywood Smile', icon: '✨' },
      { slug: 'restorative-dentistry', image: '/services/dental/restorative-dentistry.jpg', gallery: ['/services/dental/restorative-dentistry-1.jpg', '/services/dental/restorative-dentistry-2.jpg'], en: 'Restorative Dentistry', icon: '🛠️' },
      { slug: 'teeth-whitening', image: '/services/dental/teeth-whitening.jpg', gallery: ['/services/dental/teeth-whitening-1.jpg', '/services/dental/teeth-whitening-2.jpg'], en: 'Teeth Whitening', icon: '⚡' },
    ],
  },
  {
    slug: 'cosmetic',
    id: 'cosmetic',
    num: '02',
    code: 'AESTHETIC',
    en: 'Cosmetic Surgery',
    icon: '💎',
    image: '/services/cosmetic.jpg',
    groups: [
      { slug: 'face', en: 'Facial Surgery', icon: '💫', image: '/services/cosmetic/facial-aesthetics.jpg' },
      { slug: 'body', en: 'Body Surgery', icon: '🕊️', image: '/services/cosmetic/body-aesthetics.jpg' },
      { slug: 'intimate', en: 'Intimate Area Aesthetics', icon: '🌸', image: '/services/cosmetic/intimate-aesthetics.jpg' },
    ],
    services: [
      { slug: 'facelift', en: 'Facelift / Facial Aesthetics', icon: '⏳', group: 'face', image: '/services/cosmetic/facial-aesthetics.jpg', gallery: ['/services/cosmetic/facelift-1.jpg', '/services/cosmetic/facelift-2.jpg'] },
      { slug: 'brow-lift', en: 'Brow Lift', icon: '👁️', group: 'face', image: '/services/cosmetic/brow-lift.jpg', gallery: ['/services/cosmetic/brow-lift-1.jpg', '/services/cosmetic/brow-lift-2.jpg'] },
      { slug: 'rhinoplasty', en: 'Rhinoplasty', icon: '👃', group: 'face', image: '/services/cosmetic/rhinoplasty.jpg', gallery: ['/services/cosmetic/rhinoplasty-1.jpg', '/services/cosmetic/rhinoplasty-2.jpg'] },
      { slug: 'otoplasty', en: 'Otoplasty', icon: '👂', group: 'face', image: '/services/cosmetic/otoplasty.jpg', gallery: ['/services/cosmetic/otoplasty-1.jpg', '/services/cosmetic/otoplasty-2.jpg'] },
      { slug: 'lip-aesthetics', en: 'Lip Aesthetics / Cheiloplasty', icon: '💋', group: 'face', image: '/services/cosmetic/lip-aesthetics.jpg', gallery: ['/services/cosmetic/lip-aesthetics-1.jpg', '/services/cosmetic/lip-aesthetics-2.jpg'] },
      { slug: 'neck-lift', en: 'Neck Lift / Platysmaplasty', icon: '🦢', group: 'face', image: '/services/cosmetic/neck-lift.jpg', gallery: ['/services/cosmetic/neck-lift-1.jpg', '/services/cosmetic/neck-lift-2.jpg'] },
      { slug: 'blepharoplasty', en: 'Blepharoplasty / Eyelid Surgery', icon: '👀', group: 'face', image: '/services/cosmetic/blepharoplasty.jpg', gallery: ['/services/cosmetic/blepharoplasty-1.jpg', '/services/cosmetic/blepharoplasty-2.jpg'] },
      { slug: 'forehead-contouring', en: 'Forehead Reduction / Contouring', icon: '🪞', group: 'face', image: '/services/cosmetic/forehead-contouring.jpg', gallery: ['/services/cosmetic/forehead-contouring-1.jpg', '/services/cosmetic/forehead-contouring-2.jpg'] },
      { slug: 'genioplasty', en: 'Genioplasty / Chin Augmentation', icon: '🪨', group: 'face', image: '/services/cosmetic/genioplasty.jpg', gallery: ['/services/cosmetic/genioplasty-1.jpg', '/services/cosmetic/genioplasty-2.jpg'] },
      { slug: 'cheek-enhancement', en: 'Cheek Enhancement / Dimples', icon: '😊', group: 'face', image: '/services/cosmetic/cheek-enhancement.jpg', gallery: ['/services/cosmetic/cheek-enhancement-1.jpg', '/services/cosmetic/cheek-enhancement-2.jpg'] },
      { slug: 'body-contouring', en: 'Body Contouring / Liposuction', icon: '🧬', group: 'body', image: '/services/cosmetic/body-contouring.jpg', gallery: ['/services/cosmetic/body-contouring-1.jpg', '/services/cosmetic/body-contouring-2.jpg'] },
      { slug: 'breast-surgery', en: 'Breast Surgery / Mammoplasty', icon: '🎗️', group: 'body', image: '/services/cosmetic/breast-surgery.jpg', gallery: ['/services/cosmetic/breast-surgery-1.jpg', '/services/cosmetic/breast-surgery-2.jpg'] },
      { slug: 'gynecomastia', en: 'Gynecomastia Treatment', icon: '🧑‍⚕️', group: 'body', image: '/services/cosmetic/gynecomastia.jpg', gallery: ['/services/cosmetic/gynecomastia-1.jpg', '/services/cosmetic/gynecomastia-2.jpg'] },
      { slug: 'tummy-tuck', en: 'Abdominoplasty / Tummy Tuck', icon: '🌀', group: 'body', image: '/services/cosmetic/tummy-tuck.jpg', gallery: ['/services/cosmetic/tummy-tuck-1.jpg', '/services/cosmetic/tummy-tuck-2.jpg'] },
      { slug: 'arm-lift', en: 'Brachioplasty / Arm Lift', icon: '💪', group: 'body', image: '/services/cosmetic/arm-lift.jpg', gallery: ['/services/cosmetic/arm-lift-1.jpg', '/services/cosmetic/arm-lift-2.jpg'] },
      { slug: 'thigh-lift', en: 'Thighplasty / Thigh Lift', icon: '🦵', group: 'body', image: '/services/cosmetic/thigh-lift.jpg', gallery: ['/services/cosmetic/thigh-lift-1.jpg', '/services/cosmetic/thigh-lift-2.jpg'] },
      { slug: 'bbl', en: 'Buttock Aesthetics / BBL', icon: '🍑', group: 'intimate', image: '/services/cosmetic/bbl.jpg', gallery: ['/services/cosmetic/bbl-1.jpg', '/services/cosmetic/bbl-2.jpg'] },
      { slug: 'vaginal-rejuvenation', en: 'Vaginal Rejuvenation / Labiaplasty', icon: '🌸', group: 'intimate', image: '/services/cosmetic/vaginal-rejuvenation.jpg' },
      { slug: 'vaginal-fat-filler', en: 'Vaginal Fat & Filler Injection', icon: '💉', group: 'intimate', image: '/services/cosmetic/vaginal-fat-filler.jpg' },
      { slug: 'vaginoplasty', en: 'Vaginoplasty', icon: '🩺', group: 'intimate', image: '/services/cosmetic/vaginoplasty.jpg' },
      { slug: 'penile-aesthetics', en: 'Penile Aesthetics', icon: '♂️', group: 'intimate', image: '/services/cosmetic/penile-aesthetics.jpg' },
      { slug: 'penile-lengthening', en: 'Penile Lengthening', icon: '📏', group: 'intimate', image: '/services/cosmetic/penile-lengthening.jpg' },
    ],
  },
  {
    slug: 'hair',
    id: 'hair',
    num: '03',
    code: 'HAIR',
    en: 'Hair Transplantation',
    icon: '💇',
    image: '/services/hair.jpg',
    services: [
      { slug: 'scalp-hair-transplant', en: 'Scalp Hair Transplantation', icon: '🌱', image: '/services/hair/scalp-hair-transplant.jpg', gallery: ['/services/hair/scalp-hair-transplant-1.jpg', '/services/hair/scalp-hair-transplant-2.jpg'] },
      { slug: 'beard-transplant', en: 'Beard & Mustache Transplantation', icon: '🧔', image: '/services/hair/beard-transplant.jpg', gallery: ['/services/hair/beard-transplant-1.jpg', '/services/hair/beard-transplant-2.jpg'] },
      { slug: 'eyebrow-transplant', en: 'Eyebrow Transplantation', icon: '🪶', image: '/services/hair/eyebrow-transplant.jpg', gallery: ['/services/hair/eyebrow-transplant-1.jpg', '/services/hair/eyebrow-transplant-2.jpg'] },
    ],
  },
  {
    slug: 'bariatric',
    id: 'obesity',
    num: '04',
    code: 'BARIATRIC',
    en: 'Bariatric Surgery & Weight Loss',
    icon: '⚖️',
    image: '/services/obesity.jpg',
    services: [
      { slug: 'gastric-sleeve', en: 'Gastric Sleeve / Sleeve Gastrectomy', icon: '🩺', image: '/services/bariatric/gastric-sleeve.jpg', gallery: ['/services/bariatric/gastric-sleeve-1.jpg', '/services/bariatric/gastric-sleeve-2.jpg'] },
      { slug: 'gastric-bypass', en: 'Gastric Bypass Surgery', icon: '🔁', image: '/services/bariatric/gastric-bypass.jpg', gallery: ['/services/bariatric/gastric-bypass-1.jpg', '/services/bariatric/gastric-bypass-2.jpg'] },
      { slug: 'gastric-balloon', en: 'Gastric Balloon', icon: '🎈', image: '/services/bariatric/gastric-balloon.jpg', gallery: ['/services/bariatric/gastric-balloon-1.jpg', '/services/bariatric/gastric-balloon-2.jpg'] },
      { slug: 'gastric-botox', en: 'Gastric Botox Injection', icon: '💉', image: '/services/bariatric/gastric-botox.jpg', gallery: ['/services/bariatric/gastric-botox-1.jpg', '/services/bariatric/gastric-botox-2.jpg'] },
    ],
  },
]

export function getDepartment(slug: string): DepartmentDef | undefined {
  return DEPARTMENTS.find((d) => d.slug === slug)
}

/** dict.services.categories[].id → department URL slug */
export const DEPT_SLUG_BY_ID: Record<string, DepartmentDef['slug']> = {
  dental: 'dental',
  cosmetic: 'cosmetic',
  hair: 'hair',
  obesity: 'bariatric',
}

export function getService(deptSlug: string, serviceSlug: string):
  | { department: DepartmentDef; service: SubServiceDef }
  | undefined {
  const department = getDepartment(deptSlug)
  const service = department?.services.find((s) => s.slug === serviceSlug)
  return department && service ? { department, service } : undefined
}
