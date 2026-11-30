import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { JsonLd } from '@/components/marketing/json-ld';
import { SITE_NAME, absoluteUrl, getOperator, OG_IMAGES } from '@/lib/site';

// Dane kontaktowe pochodzą ze zmiennych środowiskowych serwera, więc strona jest renderowana przy każdym żądaniu.
export const dynamic = 'force-dynamic';

const TITLE = 'Kontakt — OptykCRM';
const DESC = 'Napisz lub zadzwoń w sprawie programu OptykCRM dla salonów optycznych: warunki po okresie próbnym, pytania o funkcje, dane osobowe.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: '/kontakt' },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl('/kontakt'), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

export default function KontaktPage() {
  const op = getOperator();
  const hasContact = Boolean(op.email || op.telefon);
  const tel = op.telefon.replace(/[^\d+]/g, '');

  return (
    <PageShell>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: TITLE,
          url: absoluteUrl('/kontakt'),
          isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: absoluteUrl('/') },
        }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Kontakt' }]} />
        <PageHeading
          eyebrow="Kontakt"
          title="Masz pytanie? Napisz."
          lead="Odpowiadamy na pytania o program, o warunki po okresie próbnym i o dane osobowe."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {op.email && (
            <a href={`mailto:${op.email}`} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/25">
              <p className="text-sm text-white/45">E-mail</p>
              <p className="mt-2 break-all text-xl font-semibold text-white">{op.email}</p>
            </a>
          )}
          {op.telefon && (
            <a href={`tel:${tel}`} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/25">
              <p className="text-sm text-white/45">Telefon</p>
              <p className="mt-2 text-xl font-semibold text-white">{op.telefon}</p>
            </a>
          )}
          {!hasContact && (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:col-span-2">
              <p className="text-white/70">
                Dane kontaktowe pokażemy po zalogowaniu do panelu. Możesz też założyć konto i wypróbować program przez 5 dni.
              </p>
            </div>
          )}
        </div>

        {(op.nazwa || op.adres || op.nip) && (
          <section className="mt-12 text-white/60" aria-labelledby="operator">
            <h2 id="operator" className="text-xl font-semibold text-white">Operator serwisu</h2>
            <p className="mt-3 leading-relaxed">
              {op.nazwa}
              {op.adres && <><br />{op.adres}</>}
              {op.nip && <><br />NIP: {op.nip}</>}
            </p>
          </section>
        )}

        <p className="mt-12 text-white/55">
          Zasady przetwarzania danych: <Link href="/polityka-prywatnosci" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">polityka prywatności</Link>.
          Chcesz zobaczyć program? Wejdź na stronę <Link href="/funkcje" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">Funkcje</Link>.
        </p>
      </div>
    </PageShell>
  );
}
