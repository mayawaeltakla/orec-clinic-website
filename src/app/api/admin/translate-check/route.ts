import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/admin-auth'
import { translationDiagnostics } from '@/lib/translate'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 30

/** Open /api/admin/translate-check while signed in as admin to see why automatic translation fails. */
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 })
  return NextResponse.json(await translationDiagnostics())
}
