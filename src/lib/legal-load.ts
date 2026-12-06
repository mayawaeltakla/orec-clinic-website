import type { LanguageCode } from '@/lib/i18n'
import { getLegalDoc, type LegalDoc } from './legal-content'

type Kind = 'privacy' | 'terms'

/**
 * Loads the full legal text for a language (server side only, so the large JSON files never reach the browser bundle).
 * Files: src/lib/legal/<code>-<kind>.json (de-CH reuses de with ß→ss). Missing file → the older short text / English fallback.
 */
export async function loadLegalDoc(kind: Kind, lang: LanguageCode): Promise<{ doc: LegalDoc; fallback: boolean }> {
  const base = getLegalDoc(kind, lang)
  if (lang === 'ar') return base
  const code = lang === 'deCH' ? 'de' : lang
  try {
    const mod = await import(`./legal/${code}-${kind}.json`)
    let sections = (mod.default ?? mod) as LegalDoc['sections']
    if (lang === 'deCH') sections = JSON.parse(JSON.stringify(sections).replace(/ß/g, 'ss'))
    return { doc: { title: base.doc.title, sections }, fallback: false }
  } catch {
    return base
  }
}
