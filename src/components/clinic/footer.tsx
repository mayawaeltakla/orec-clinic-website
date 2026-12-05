'use client'

import { FAQ } from '@/lib/i18n/faq'
import { PAGE_LABELS } from '@/lib/i18n/page-labels'
import { SECTION_LABELS } from '@/lib/i18n/section-labels'
import { useLanguage } from './language-context'
import { CLINIC } from '@/lib/i18n'
import { DEPT_SLUG_BY_ID } from '@/lib/services-content/config'
import { Mail, Phone, MapPin, Clock, Star } from 'lucide-react'
import { AVAILABLE_247, RATE_US } from '@/lib/i18n/availability'
import { SOCIALS } from './social-icons'

export function Footer() {
  const { dict, lp, lang } = useLanguage()
  const f = dict.footer

  const quickLinks = [
    { href: '/', label: dict.nav.home },
    { href: '/services', label: dict.nav.services },
    { href: '/about', label: dict.nav.about },
    { href: '/why', label: dict.nav.why },
    { href: '/team', label: PAGE_LABELS[lang.code].nav },
    { href: '/experiences', label: SECTION_LABELS[lang.code].experiences },
    { href: '/blog', label: SECTION_LABELS[lang.code].blog },
    { href: '/faq', label: FAQ[lang.code].nav },
    { href: '/contact', label: dict.nav.contact },
    { href: '/privacy', label: PAGE_LABELS[lang.code].privacy },
    { href: '/terms', label: PAGE_LABELS[lang.code].terms },
  ]

  const socials = SOCIALS

  return (
    <footer className="vars-navy leaf-navy relative mt-auto overflow-hidden border-t border-[var(--champagne)]/40 bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand — official Orec Clinic logo */}
          <div>
            <a href={lp('/')} className="inline-flex items-center" aria-label="Orec Clinic">
                  <img
                src="/orec-logo.png"
                alt="Orec Clinic — عيادة أوريك"
                className="h-16 w-auto"
                width={126}
                height={64}
              />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{f.tagline}</p>
            <p className="mt-3 text-[11px] font-bold tracking-[0.25em] text-gold/70" dir="ltr">
              {f.care}
            </p>
            <div className="mt-5">
              <span className="text-sm font-semibold text-foreground/85">{f.follow}</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {socials.map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-foreground/85 transition-all hover:border-gold hover:bg-gold hover:text-navy"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </a>
                ))}
              </div>
              <a
                href={`https://wa.me/${CLINIC.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp — Orec Clinic"
                className="mt-5 inline-block transition hover:scale-[1.03]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logos/footer/plaque.png" alt="Orec Clinic — Sağlık Hizmetleri, Ağız ve Diş Sağlığı Polikliniği" width={900} height={300} className="h-auto w-56 max-w-full" loading="lazy" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-gold-2">{f.quickLinks}</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={lp(l.href)}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-gold-2"
                  >
                    <span className="h-1 w-1 rounded-full bg-gold/60" aria-hidden />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-gold-2">{f.servicesTitle}</h3>
            <ul className="mt-4 space-y-2.5">
              {dict.services.categories.map((c) => (
                <li key={c.id}>
                  <a
                    href={lp(`/services/${DEPT_SLUG_BY_ID[c.id] ?? ''}`)}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-gold-2"
                  >
                    <span className="h-1 w-1 rounded-full bg-gold/60" aria-hidden />
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col items-start gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/footer/health-turkiye.png" alt="Health Türkiye" width={500} height={319} className="h-auto w-32" loading="lazy" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/footer/tursab.png" alt="TÜRSAB" width={500} height={204} className="h-auto w-32" loading="lazy" />
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-gold-2">{f.contactTitle}</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a href={`mailto:${CLINIC.email}`} className="flex items-center gap-2 transition-colors hover:text-gold-2">
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                  <span dir="ltr">{CLINIC.email}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${CLINIC.phoneRaw}`} className="flex items-center gap-2 transition-colors hover:text-gold-2">
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                  <span dir="ltr">{CLINIC.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${CLINIC.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-wa"
                >
                  <span className="shrink-0 text-wa">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                  </span>
                  <span dir="ltr">{CLINIC.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(CLINIC.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 transition-colors hover:text-gold-2"
                  title={CLINIC.address}
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  <span dir="ltr">{CLINIC.address}</span>
                </a>
              </li>
              <li className="flex items-center gap-2 font-bold text-gold-2">
                <Clock className="h-4 w-4 text-gold" aria-hidden />
                {AVAILABLE_247[lang.code]}
              </li>
              {CLINIC.reviewUrl && (
                <li>
                  <a href={CLINIC.reviewUrl} target="_blank" rel="noopener noreferrer" className="btn-gold btn-shine inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-base font-extrabold">
                    <Star className="h-5 w-5 fill-current" aria-hidden />
                    {RATE_US[lang.code]}
                  </a>
                </li>
              )}
              <li>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logos/payment-methods.png" alt="Visa, Mastercard, American Express, Discover, UnionPay, PayPal, Apple Pay, Google Pay, Diners Club" width={640} height={187} className="h-auto w-64 max-w-full" loading="lazy" />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex justify-center border-t border-white/15 pt-8">
          <a href={lp('/')} aria-label="Orec Clinic — Home" className="inline-flex transition hover:scale-105">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/orec-logo.png" alt="Orec Clinic — عيادة أوريك" width={126} height={64} className="h-20 w-auto" loading="lazy" />
          </a>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-center sm:flex-row sm:text-start">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Orec Clinic — عيادة أوريك. {f.rights}
          </p>
          <p className="flex items-center gap-1.5 text-xs font-medium text-gold-2/90">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            {f.location}
          </p>
          <a href={lp('/admin')} rel="nofollow" className="text-[11px] text-muted-foreground/60 transition-colors hover:text-gold-2">
            Admin
          </a>
        </div>
      </div>
    </footer>
  )
}
