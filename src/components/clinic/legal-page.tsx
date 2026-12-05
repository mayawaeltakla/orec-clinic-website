'use client'

import { useLanguage } from './language-context'
import { ImageBanner } from './page-banner'
import { BANNERS } from '@/lib/banners'
import { PAGE_LABELS } from '@/lib/i18n/page-labels'
import { getLegalDoc, LEGAL_UPDATED } from '@/lib/legal-content'

/** Block syntax inside a section's `p` (see lib/legal-ar.ts): "#:" sub-heading, "-:" bullet, "N:" numbered, "T:" table JSON, else paragraph. */
function Blocks({ items }: { items: string[] }) {
  const out: React.ReactNode[] = []
  let list: { type: 'ul' | 'ol'; rows: string[] } | null = null
  const flush = (k: number) => {
    if (!list) return
    const Tag = list.type
    out.push(
      <Tag key={`l${k}`} className={`mt-3 space-y-2 ps-6 text-sm leading-loose text-foreground/85 sm:text-base ${Tag === 'ul' ? 'list-disc' : 'list-decimal'} marker:text-gold`}>
        {list.rows.map((r, i) => <li key={i}>{r}</li>)}
      </Tag>,
    )
    list = null
  }
  items.forEach((t, k) => {
    const num = /^(\d{1,2}):(.*)$/s.exec(t)
    if (t.startsWith('-:')) {
      if (!list || list.type !== 'ul') { flush(k); list = { type: 'ul', rows: [] } }
      list.rows.push(t.slice(2).trim())
      return
    }
    if (num) {
      if (!list || list.type !== 'ol') { flush(k); list = { type: 'ol', rows: [] } }
      list.rows.push(num[2].trim())
      return
    }
    flush(k)
    if (t.startsWith('#:')) {
      out.push(<h3 key={k} className="mt-6 text-base font-extrabold text-foreground sm:text-lg">{t.slice(2).trim()}</h3>)
    } else if (t.startsWith('T:')) {
      let rows: string[][] = []
      try { rows = JSON.parse(t.slice(2)) } catch { rows = [] }
      if (rows.length) {
        out.push(
          <div key={k} className="mt-4 overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[420px] border-collapse text-start text-sm">
              <thead>
                <tr className="bg-navy text-white">{rows[0].map((c, i) => <th key={i} className="px-4 py-3 text-start font-bold">{c}</th>)}</tr>
              </thead>
              <tbody>
                {rows.slice(1).map((r, i) => (
                  <tr key={i} className="border-t border-border odd:bg-card/60">{r.map((c, j) => <td key={j} className="px-4 py-3">{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>,
        )
      }
    } else {
      const label = t.length < 70 && t.endsWith(':')
      out.push(
        <p key={k} className={`mt-3 text-sm leading-loose sm:text-base ${label ? 'font-bold text-foreground' : 'text-foreground/85'}`}>{t}</p>,
      )
    }
  })
  flush(items.length)
  return <>{out}</>
}

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const { lang } = useLanguage()
  const L = PAGE_LABELS[lang.code]
  const { doc, fallback } = getLegalDoc(kind, lang.code)
  const title = kind === 'privacy' ? L.privacy : L.terms
  const long = doc.sections.length > 12
  return (
    <>
      <ImageBanner art={kind === 'privacy' ? BANNERS.privacy : BANNERS.terms} title={title} crumbs={[{ label: title }]} />
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
      <p className="text-xs text-muted-foreground">
        {L.updated}: <time dateTime={LEGAL_UPDATED}>{LEGAL_UPDATED}</time>
      </p>
      {fallback && L.legalNote && (
        <p className="mt-4 rounded-xl border border-border bg-card/70 px-4 py-3 text-xs text-muted-foreground" lang="en" dir="ltr">
          {L.legalNote}
        </p>
      )}
      <div lang={fallback ? 'en' : undefined} dir={fallback ? 'ltr' : undefined}>
        {long && (
          <nav aria-label={title} className="mt-8 rounded-2xl border border-border bg-card/70 p-5">
            <ol className="grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2">
              {doc.sections.map((s, i) => (
                <li key={s.h}>
                  <a href={`#s${i + 1}`} className="text-muted-foreground transition-colors hover:text-gold-2">{s.h}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="mt-8 space-y-10">
          {doc.sections.map((s, i) => (
            <section key={s.h} id={`s${i + 1}`} className="scroll-mt-28">
              <h2 className="border-s-4 border-gold ps-3 text-lg font-extrabold text-gold-2 sm:text-xl">{s.h}</h2>
              <Blocks items={s.p} />
            </section>
          ))}
        </div>
      </div>
    </article>
    </>
  )
}
