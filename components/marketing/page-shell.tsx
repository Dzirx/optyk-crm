'use client';

// Wspólna rama podstron informacyjnych: tło, nawigacja, stopka, okruszki.

import Link from 'next/link';
import { MotionConfig } from 'motion/react';
import { Backdrop } from '@/components/landing/ui';
import { Footer, Nav } from '@/components/landing/site-chrome';

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#05060a] font-sans text-white antialiased selection:bg-violet-400/30">
        <Backdrop />
        <Nav />
        <main className="relative pt-28 pb-20 sm:pt-36">{children}</main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Okruszki" className="mb-6 text-sm text-white/45">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="hover:text-white">Strona główna</Link>
        </li>
        {items.map((it) => (
          <li key={it.label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {it.href ? <Link href={it.href} className="hover:text-white">{it.label}</Link> : <span className="text-white/70">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeading({ eyebrow, title, lead }: { eyebrow?: string; title: React.ReactNode; lead?: string }) {
  return (
    <header className="max-w-3xl">
      {eyebrow && <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">{eyebrow}</p>}
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.02em] text-white sm:text-5xl">{title}</h1>
      {lead && <p className="mt-5 text-lg leading-relaxed text-white/60">{lead}</p>}
    </header>
  );
}

/** Tekst prawny: nagłówki, akapity i listy z czytelnymi odstępami. */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-10 max-w-3xl space-y-4 leading-relaxed text-white/65 [&_a]:text-white [&_a]:underline [&_a]:decoration-white/30 [&_a]:underline-offset-4 hover:[&_a]:decoration-white [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_li]:pl-1 [&_strong]:text-white/90 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
      {children}
    </div>
  );
}
