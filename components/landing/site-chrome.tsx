'use client';

// Nawigacja i stopka wspólne dla strony głównej i podstron informacyjnych.

import Link from 'next/link';
import { useState } from 'react';
import { useScroll, useMotionValueEvent } from 'motion/react';
import { Logo } from './ui';
import { appHref } from '@/lib/site';

const NAV = [
  { href: '/funkcje', label: 'Funkcje' },
  { href: '/wersja-windows', label: 'Windows' },
  { href: '/cennik', label: 'Cennik' },
  { href: '/poradnik', label: 'Poradnik' },
  { href: '/pytania', label: 'Pytania' },
  { href: '/kontakt', label: 'Kontakt' },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-white/10 bg-[#05060a]/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo href="/" />
        <nav aria-label="Główna nawigacja" className="hidden items-center gap-8 text-sm text-white/60 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="transition-colors hover:text-white">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={appHref('/login')} className="hidden rounded-full px-4 py-2 text-sm text-white/70 transition-colors hover:text-white sm:block">
            Zaloguj się
          </Link>
          <Link
            href={appHref('/register')}
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#05060a] transition-transform hover:scale-[1.03]"
          >
            Załóż konto
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 md:hidden"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Menu mobilne" className="border-t border-white/10 px-4 py-3 md:hidden">
          <ul className="space-y-1">
            {[...NAV, { href: appHref('/login'), label: 'Zaloguj się' }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-white/80 hover:bg-white/5 hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

const FOOTER_COLS = [
  {
    title: 'Program',
    links: [
      { href: '/program-dla-optyka', label: 'Program dla optyka' },
      { href: '/funkcje', label: 'Funkcje i zrzuty ekranu' },
      { href: '/jak-to-dziala', label: 'Jak to działa' },
      { href: '/wersja-windows', label: 'Wersja na Windows' },
      { href: '/cennik', label: 'Cennik' },
      { href: '/pytania', label: 'Pytania i odpowiedzi' },
      { href: '/poradnik', label: 'Poradnik' },
    ],
  },
  {
    title: 'Funkcje',
    links: [
      { href: '/funkcje/zlecenia-okularowe', label: 'Zlecenia na okulary' },
      { href: '/funkcje/karta-klienta', label: 'Karta klienta' },
      { href: '/funkcje/sms-przypomnienia-i-opinie', label: 'SMS i opinie Google' },
      { href: '/funkcje/magazyn-optyczny', label: 'Magazyn optyczny' },
      { href: '/funkcje/inwentaryzacja', label: 'Inwentaryzacja' },
      { href: '/funkcje/wydruk-zlecenia', label: 'Wydruk zlecenia' },
    ],
  },
  {
    title: 'Konto',
    links: [
      { href: appHref('/register'), label: 'Wypróbuj 5 dni za darmo' },
      { href: appHref('/login'), label: 'Logowanie' },
      { href: '/kontakt', label: 'Kontakt' },
    ],
  },
  {
    title: 'Informacje prawne',
    links: [
      { href: '/polityka-prywatnosci', label: 'Polityka prywatności' },
      { href: '/cookies', label: 'Pliki cookie' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <Logo href="/" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/45">
              CRM dla salonów optycznych: klienci, wizyty, zlecenia z receptą, magazyn i SMS-y.
            </p>
          </div>
          {FOOTER_COLS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">{col.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/55">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-12 border-t border-white/5 pt-6 text-sm text-white/35">© {new Date().getFullYear()} OptykCRM</p>
      </div>
    </footer>
  );
}
