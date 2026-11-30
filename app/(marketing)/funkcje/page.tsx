import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/landing/ui';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { Screenshot } from '@/components/marketing/screenshot';
import { JsonLd } from '@/components/marketing/json-ld';
import { SITE_NAME, absoluteUrl, OG_IMAGES, appHref } from '@/lib/site';

const TITLE = 'Funkcje programu dla salonu optycznego — zrzuty ekranu';
const DESC =
  'Zobacz program OptykCRM: karta klienta, wizyty, zlecenia z receptą, magazyn soczewek i oprawek, SMS-y i wydruk zlecenia. Zrzuty ekranu z panelu.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: '/funkcje' },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl('/funkcje'), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

// Podstrony z pełnym opisem funkcji (linkowanie wewnętrzne).
const MORE: Record<string, { href: string; label: string }> = {
  klienci: { href: '/funkcje/karta-klienta', label: 'Więcej o karcie klienta' },
  wizyty: { href: '/funkcje/sms-przypomnienia-i-opinie', label: 'Więcej o przypomnieniach SMS' },
  zlecenia: { href: '/funkcje/zlecenia-okularowe', label: 'Więcej o zleceniach' },
  zlecenie: { href: '/funkcje/zlecenia-okularowe', label: 'Jak prowadzić zlecenie z receptą' },
  magazyn: { href: '/funkcje/magazyn-optyczny', label: 'Więcej o magazynie i inwentaryzacji' },
  sms: { href: '/funkcje/sms-przypomnienia-i-opinie', label: 'Więcej o SMS-ach i opiniach' },
  wydruk: { href: '/funkcje/wydruk-zlecenia', label: 'Więcej o wydruku zlecenia' },
};

const FEATURES = [
  {
    id: 'panel',
    shot: 'panel',
    title: 'Panel na początek dnia',
    text: 'Po zalogowaniu widzisz najważniejsze liczby i najbliższe wizyty. Wiesz, co jest do zrobienia, zanim otworzysz drzwi salonu.',
    alt: 'Panel główny OptykCRM z najbliższymi wizytami i podsumowaniem',
  },
  {
    id: 'klienci',
    shot: 'klienci',
    title: 'Karta klienta',
    text: 'Historia wizyt i zleceń w jednym miejscu. Przy kliencie zapisujesz też zgodę na SMS.',
    alt: 'Lista klientów w programie OptykCRM',
  },
  {
    id: 'wizyty',
    shot: 'wizyty',
    title: 'Wizyty i przypomnienia',
    text: 'Ustawiasz datę wizyty. System sam wysyła przypomnienie SMS. Mniej pustych terminów w kalendarzu.',
    alt: 'Lista wizyt z terminami i statusem przypomnienia SMS',
  },
  {
    id: 'zlecenia',
    shot: 'zlecenia',
    title: 'Lista zleceń',
    text: 'Każde zlecenie ma status. Widzisz, które okulary są gotowe i na jakie elementy jeszcze czekasz.',
    alt: 'Lista zleceń na okulary ze statusami',
  },
  {
    id: 'zlecenie',
    shot: 'zlecenie',
    title: 'Zlecenie z pełną receptą',
    text: 'SPH, CYL, oś, ADD i PD osobno dla oka prawego i lewego. Okulary do dali, do bliży, progresywne i soczewki kontaktowe. Suma i kwota do zapłaty liczą się same.',
    alt: 'Formularz zlecenia z receptą, oprawką i szkłami',
  },
  {
    id: 'magazyn',
    shot: 'magazyn',
    title: 'Magazyn, który się zgadza',
    text: 'Soczewki i oprawki na stanie. Wybierasz je w zleceniu, a stan zmniejsza się automatycznie. Po usunięciu zlecenia wraca.',
    alt: 'Magazyn oprawek i soczewek ze stanami',
  },
  {
    id: 'sms',
    shot: 'sms',
    title: 'SMS-y i prośby o opinię',
    text: 'Przypomnienia o wizytach, prośby o opinię w Google i wysyłki grupowe do wybranych klientów. Przez SMSAPI.pl lub SMSPlanet.',
    alt: 'Historia wiadomości SMS wysłanych do klientów',
  },
  {
    id: 'wydruk',
    shot: 'wydruk',
    title: 'Wydruk zlecenia',
    text: 'Jedna kartka, dwie części: dla salonu i dla klienta. Z receptą, cenami, zaliczką i kwotą do zapłaty.',
    alt: 'Podgląd wydruku zlecenia z częścią dla salonu i dla klienta',
  },
];

export default function FunkcjePage() {
  return (
    <PageShell>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: SITE_NAME, item: absoluteUrl('/') },
            { '@type': 'ListItem', position: 2, name: 'Funkcje', item: absoluteUrl('/funkcje') },
          ],
        }}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Funkcje' }]} />
        <PageHeading
          eyebrow="Funkcje"
          title="Zobacz program, zanim założysz konto."
          lead="Poniżej są zrzuty ekranu z prawdziwego panelu OptykCRM. Wszystkie dane na zdjęciach są wymyślone."
        />

        <ul className="mt-8 flex flex-wrap gap-2 text-sm" aria-label="Skróty do funkcji">
          {FEATURES.map((f) => (
            <li key={f.id}>
              <a href={`#${f.id}`} className="inline-block rounded-full border border-white/10 px-3.5 py-1.5 text-white/60 transition-colors hover:border-white/30 hover:text-white">
                {f.title}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16 space-y-24">
          {FEATURES.map((f, i) => (
            <section key={f.id} id={f.id} className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <Reveal className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <h2 className="text-3xl font-semibold tracking-[-0.02em] text-white">{f.title}</h2>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/60">{f.text}</p>
                {MORE[f.id] && (
                  <Link href={MORE[f.id].href} className="mt-5 inline-block text-white/85 underline decoration-white/30 underline-offset-4 hover:decoration-white">
                    {MORE[f.id].label} →
                  </Link>
                )}
              </Reveal>
              <Reveal delay={0.1}>
                <Screenshot name={f.shot} alt={f.alt} priority={i === 0} />
              </Reveal>
            </section>
          ))}
        </div>

        <section className="mt-28 rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center sm:p-12">
          <h2 className="text-3xl font-semibold tracking-[-0.02em] text-white">Sprawdź to na swoich danych.</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/60">
            Załóż konto i korzystaj z wszystkich funkcji przez 5 dni za darmo. Nie podajesz karty.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href={appHref('/register')} className="rounded-full bg-white px-7 py-3.5 font-semibold text-[#05060a] transition-transform hover:scale-[1.03]">
              Wypróbuj 5 dni za darmo →
            </Link>
            <Link href="/jak-to-dziala" className="rounded-full border border-white/15 px-7 py-3.5 font-medium text-white/80 transition-colors hover:text-white">
              Zobacz, jak to działa
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
