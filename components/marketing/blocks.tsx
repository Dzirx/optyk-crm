// Bloki treści stron informacyjnych (renderowane na serwerze, bez animacji).

import Link from 'next/link';
import { appHref } from '@/lib/site';
import type { FaqItem } from './schema';

/** Odpowiedź w 2–3 zdaniach zaraz pod nagłówkiem. Asystenci AI i wyszukiwarki cytują zwykle ten fragment. */
export function AnswerBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-8 max-w-3xl rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.04] p-6">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-200/70">W skrócie</p>
      <div className="mt-3 text-lg leading-relaxed text-white/80">{children}</div>
    </div>
  );
}

/** Sekcja z nagłówkiem H2 i treścią w stylu tekstu ciągłego. */
export function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-14 max-w-3xl scroll-mt-28">
      <h2 className="text-2xl font-semibold tracking-[-0.01em] text-white sm:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-white/65 [&_a]:text-white [&_a]:underline [&_a]:decoration-white/30 [&_a]:underline-offset-4 hover:[&_a]:decoration-white [&_li]:pl-1 [&_strong]:text-white/90 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6">
        {children}
      </div>
    </section>
  );
}

/** Widoczna lista pytań. Te same pozycje trafiają do faqLd() na tej samej stronie. */
export function FaqList({ items, title = 'Pytania i odpowiedzi' }: { items: FaqItem[]; title?: string }) {
  // Id z tytułu: na jednej stronie może być kilka list (np. /pytania).
  const id = `faq-${title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
  return (
    <section id={id} className="mt-16 max-w-3xl scroll-mt-28" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="text-2xl font-semibold text-white sm:text-3xl">{title}</h2>
      <div className="mt-6 space-y-3">
        {items.map((f) => (
          <details key={f.q} className="group rounded-2xl border border-white/10 bg-white/[0.03] open:bg-white/[0.05]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium text-white [&::-webkit-details-marker]:hidden">
              <h3 className="text-base font-medium">{f.q}</h3>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-white/60">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export type RelatedLink = { href: string; title: string; desc: string };

/** Linki do pokrewnych stron (linkowanie wewnętrzne). */
export function RelatedLinks({ items, title = 'Zobacz też' }: { items: RelatedLink[]; title?: string }) {
  return (
    <nav className="mt-16" aria-label={title}>
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="block h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/25">
              <span className="font-medium text-white">{l.title} →</span>
              <span className="mt-1 block text-sm leading-relaxed text-white/50">{l.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Wezwanie do działania na końcu strony. */
export function CtaBox({ title = 'Sprawdź OptykCRM w swoim salonie.', text = 'Załóż konto i korzystaj ze wszystkich funkcji przez 5 dni za darmo. Nie podajesz karty płatniczej.' }: { title?: string; text?: string }) {
  return (
    <section className="mt-20 rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center sm:p-12">
      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">{title}</h2>
      <p className="mx-auto mt-4 max-w-xl text-white/60">{text}</p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link href={appHref('/register')} className="rounded-full bg-white px-7 py-3.5 font-semibold text-[#05060a] transition-transform hover:scale-[1.03]">
          Wypróbuj 5 dni za darmo →
        </Link>
        <Link href="/kontakt" className="rounded-full border border-white/15 px-7 py-3.5 font-medium text-white/80 transition-colors hover:text-white">
          Zapytaj o warunki
        </Link>
      </div>
    </section>
  );
}
