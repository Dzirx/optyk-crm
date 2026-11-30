import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/landing/ui';
import { STEPS } from '@/components/landing/content';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { JsonLd } from '@/components/marketing/json-ld';
import { SITE_NAME, absoluteUrl, OG_IMAGES, appHref } from '@/lib/site';

const TITLE = 'Jak działa OptykCRM — od wizyty do opinii w Google';
const DESC =
  'Cztery kroki w salonie optycznym: klient i wizyta, zlecenie z receptą, wydruk i odbiór, prośba o opinię w Google. Plus pierwsze kroki po założeniu konta.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: '/jak-to-dziala' },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl('/jak-to-dziala'), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

const FIRST_STEPS = [
  { title: 'Załóż konto', text: 'Podajesz imię i nazwisko, e-mail i hasło. Nie podajesz karty płatniczej. Nazwę salonu wpiszesz po zalogowaniu.' },
  { title: 'Uzupełnij dane salonu', text: 'W ustawieniach wpisujesz dane salonu. Pojawią się na wydruku zlecenia.' },
  { title: 'Połącz dostawcę SMS', text: 'Masz konto w SMSAPI.pl albo SMSPlanet? Wpisz klucz w ustawieniach salonu. Bez tego program nie wysyła SMS-ów.' },
  { title: 'Dodaj klientów i magazyn', text: 'Wpisz klientów i stan oprawek oraz soczewek. Potem wybierasz je w zleceniach.' },
];

export default function JakToDzialaPage() {
  return (
    <PageShell>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: SITE_NAME, item: absoluteUrl('/') },
            { '@type': 'ListItem', position: 2, name: 'Jak to działa', item: absoluteUrl('/jak-to-dziala') },
          ],
        }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Jak to działa' }]} />
        <PageHeading
          eyebrow="Jak to działa"
          title="Od wizyty do opinii. W czterech krokach."
          lead="Tak wygląda zwykły dzień w salonie z OptykCRM. Każdy krok zajmuje kilka minut."
        />

        <ol className="mt-14 space-y-10">
          {STEPS.map((s, i) => (
            <Reveal key={s.title}>
              <li className="flex gap-5 sm:gap-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0b0d15] font-mono text-white">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h2 className="pt-2 text-2xl font-semibold text-white">{s.title}</h2>
                  <p className="mt-2 max-w-xl leading-relaxed text-white/60">{s.desc}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
        <p className="mt-10 text-white/55">
          Każdy z tych kroków zobaczysz na zrzutach ekranu na stronie{' '}
          <Link href="/funkcje" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
            Funkcje
          </Link>
          .
        </p>

        <section className="mt-24" aria-labelledby="pierwsze-kroki">
          <h2 id="pierwsze-kroki" className="text-3xl font-semibold tracking-[-0.02em] text-white">
            Pierwsze kroki po założeniu konta
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {FIRST_STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="font-mono text-sm text-white/40">Krok {i + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/55">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-24 rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-10" aria-labelledby="dane">
          <h2 id="dane" className="text-2xl font-semibold text-white">Co z danymi klientów?</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/60">
            Dane klientów salonu są oddzielone od danych innych salonów. Każdy salon widzi tylko swoje wpisy. Zasady przetwarzania danych
            opisuje{' '}
            <Link href="/polityka-prywatnosci" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
              polityka prywatności
            </Link>
            , a to, co program zapisuje w przeglądarce, opisuje strona{' '}
            <Link href="/cookies" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
              pliki cookie
            </Link>
            .
          </p>
        </section>

        <div className="mt-20 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href={appHref('/register')} className="rounded-full bg-white px-7 py-3.5 font-semibold text-[#05060a] transition-transform hover:scale-[1.03]">
            Wypróbuj 5 dni za darmo →
          </Link>
          <Link href="/kontakt" className="rounded-full border border-white/15 px-7 py-3.5 font-medium text-white/80 transition-colors hover:text-white">
            Masz pytanie? Napisz do nas
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
