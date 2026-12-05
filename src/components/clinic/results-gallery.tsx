'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from './language-context'
import { Ornament } from './ornament'
import { clientHome } from '@/lib/i18n/client-home'
import Image from 'next/image'
import { RESULTS, type ResultItem } from '@/lib/results'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'

/** Masonry grid of the combined before/after photos supplied by the clinic. */
export function ResultsPhotos({ items, alt }: { items: ResultItem[]; alt: string }) {
  const photos = items.filter((x) => x.image)
  if (photos.length === 0) return null
  return (
    <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
      {photos.map((r) => (
        <li key={r.image} className="break-inside-avoid overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <Image src={r.image!} alt={r.label ?? alt} width={r.w ?? 1000} height={r.h ?? 1300} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="h-auto w-full" />
        </li>
      ))}
    </ul>
  )
}

type Card = { key: string; label?: string; imgs: { src: string; w: number; h: number; alt: string }[] }

/** «نتائج تتحدث عن نفسها» — continuously moving ribbon of real patient results (pause on touch/hover, swipe to browse). */
export function ResultsGallery({ dept }: { dept?: string } = {}) {
  const { lang } = useLanguage()
  const T = clientHome(lang.code)
  const all = RESULTS.filter((x) => (dept ? x.dept === dept : true))
  const [zoom, setZoom] = useState<Card | null>(null)
  const box = useRef<HTMLDivElement>(null)

  const cards: Card[] = all.flatMap((r, k): Card[] => {
    if (r.before && r.after) {
      const w = r.w ?? 1000, h = r.h ?? 1000
      return [{ key: `p${k}`, label: r.label, imgs: [
        { src: r.before, w, h, alt: 'Before' },
        { src: r.after, w, h, alt: 'After' },
      ] }]
    }
    if (r.image) return [{ key: `i${k}`, label: r.label, imgs: [{ src: r.image, w: r.w ?? 1000, h: r.h ?? 1300, alt: r.label ?? T.resultsTitle }] }]
    return []
  })

  useEffect(() => {
    const el = box.current
    if (!el || cards.length === 0) return
    let pos = el.scrollLeft
    let raf = 0
    let holdUntil = 0
    const hold = (ms = 2500) => { holdUntil = Date.now() + ms }
    const onUser = () => { hold(); pos = el.scrollLeft }
    const tick = () => {
      if (Date.now() > holdUntil && !document.hidden) {
        const half = el.scrollWidth / 2
        pos += 0.7
        if (half > 0 && pos >= half) pos -= half
        el.scrollLeft = pos
      } else {
        pos = el.scrollLeft
      }
      raf = requestAnimationFrame(tick)
    }
    el.addEventListener('pointerdown', onUser)
    el.addEventListener('wheel', onUser, { passive: true })
    el.addEventListener('touchstart', onUser, { passive: true })
    const enter = () => hold(1e9)
    const leave = () => hold(800)
    el.addEventListener('mouseenter', enter)
    el.addEventListener('mouseleave', leave)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointerdown', onUser)
      el.removeEventListener('wheel', onUser)
      el.removeEventListener('touchstart', onUser)
      el.removeEventListener('mouseenter', enter)
      el.removeEventListener('mouseleave', leave)
    }
  }, [cards.length])

  if (cards.length === 0) return null
  const loop = [...cards, ...cards]
  return (
    <section id="results" className="band-sky relative overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-gold" dir="ltr">{T.resultsEyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl"><span className="text-gold-grad">{T.resultsTitle}</span></h2>
          <Ornament />
        </div>
      </div>
      <div ref={box} dir="ltr" className="mt-10 flex gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5 sm:px-6" aria-label={T.resultsTitle}>
        {loop.map((c, n) => (
          <button
            key={`${c.key}-${n}`}
            type="button"
            onClick={() => setZoom(c)}
            aria-hidden={n >= cards.length ? true : undefined}
            tabIndex={n >= cards.length ? -1 : 0}
            className="flex h-[300px] shrink-0 items-stretch gap-1 overflow-hidden rounded-2xl border border-border bg-card shadow-md transition hover:shadow-xl sm:h-[380px]"
          >
            {c.imgs.map((im, k) => (
              <span key={im.src} className="relative block h-full">
                <Image src={im.src} alt={n >= cards.length ? '' : im.alt} width={im.w} height={im.h} sizes="(min-width:640px) 400px, 300px" loading="lazy" className="h-full w-auto max-w-none" draggable={false} />
                {c.imgs.length === 2 && (
                  <span className={`absolute top-2 rounded-full bg-navy/80 px-2.5 py-0.5 text-[11px] font-bold text-white ${k === 0 ? 'left-2' : 'right-2'}`}>{k === 0 ? 'Before' : 'After'}</span>
                )}
              </span>
            ))}
          </button>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-2xl px-4 text-center text-xs leading-relaxed text-muted-foreground">{T.resultsNote}</p>

      <Dialog open={zoom !== null} onOpenChange={(o) => !o && setZoom(null)}>
        <DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto p-3 sm:p-4">
          <DialogTitle className="sr-only">{T.resultsTitle}</DialogTitle>
          {zoom && (
            <div className={`grid gap-2 ${zoom.imgs.length === 2 ? 'grid-cols-2' : 'grid-cols-1'}`} dir="ltr">
              {zoom.imgs.map((im) => (
                <Image key={im.src} src={im.src} alt={im.alt} width={im.w} height={im.h} sizes="(min-width:1024px) 480px, 90vw" className="mx-auto h-auto max-h-[80vh] w-auto max-w-full rounded-xl object-contain" />
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
