'use client'

import { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import { useLanguage } from './language-context'
import { SECTION_LABELS } from '@/lib/i18n/section-labels'

/** Shown only to a signed-in admin (the public never sees it). */
export function AdminAddButton() {
  const { lp, lang } = useLanguage()
  const [admin, setAdmin] = useState(false)
  useEffect(() => {
    let off = false
    fetch('/api/admin/me', { cache: 'no-store' })
      .then((r) => r.json())
      .then((j) => { if (!off && j?.ok) setAdmin(true) })
      .catch(() => {})
    return () => { off = true }
  }, [])
  if (!admin) return null
  return (
    <a
      href={lp('/admin?new=1')}
      rel="nofollow"
      className="btn-gold inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-bold"
    >
      <Plus className="h-4 w-4" aria-hidden />
      {SECTION_LABELS[lang.code].addPost}
    </a>
  )
}
