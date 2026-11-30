import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { AnswerBox, CtaBox, FaqList, RelatedLinks, Section } from '@/components/marketing/blocks';
import { Screenshot } from '@/components/marketing/screenshot';
import { JsonLd } from '@/components/marketing/json-ld';
import { breadcrumbLd, faqLd, type FaqItem } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';

const PATH = '/funkcje/wydruk-zlecenia';
const TITLE = 'Wydruk zlecenia na okulary A5 i C5 — OptykCRM';
const DESC =
  'Wydruk zlecenia w OptykCRM: format A5 lub koperta C5, część dla salonu z receptą i odcinek dla klienta. Dane salonu pochodzą z ustawień.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl(PATH), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

const FAQ: FaqItem[] = [
  {
    q: 'Jakie formaty wydruku obsługuje program?',
    a: 'Format A5 i kopertę C5.',
  },
  {
    q: 'Co jest na wydruku zlecenia?',
    a: 'Wydruk ma dwie części. Część dla salonu jest umową-zleceniem z receptą. Odcinek dla klienta zostaje u klienta.',
  },
  {
    q: 'Skąd program bierze dane salonu?',
    a: 'Z ustawień. Raz wpisujesz dane salonu. Program wstawia je na każdy wydruk.',
  },
  {
    q: 'Czy mogę wydrukować zlecenie ponownie?',
    a: 'Tak. Otwierasz zapisane zlecenie i drukujesz je jeszcze raz.',
  },
  {
    q: 'Czy muszę drukować każde zlecenie?',
    a: 'Nie. Zlecenie jest zapisane w programie. Wydruk robisz wtedy, gdy potrzebujesz dokumentu dla siebie albo dla klienta.',
  },
];

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={[breadcrumbLd([{ name: 'Funkcje', path: '/funkcje' }, { name: 'Wydruk zlecenia', path: PATH }]), faqLd(FAQ)]} />
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Funkcje', href: '/funkcje' }, { label: 'Wydruk zlecenia' }]} />
        <PageHeading eyebrow="Funkcje" title="Jak wydrukować zlecenie na okulary dla klienta?" />
        <AnswerBox>
          OptykCRM drukuje zlecenie w formacie A5 albo na kopercie C5. Wydruk ma część dla salonu (umowa-zlecenie z receptą) i odcinek
          dla klienta. Dane salonu program bierze z ustawień.
        </AnswerBox>

        <Section title="Co jest na wydruku">
          <ul>
            <li><strong>Część dla salonu</strong>: umowa-zlecenie z receptą.</li>
            <li><strong>Odcinek dla klienta</strong>: numer zlecenia, data odbioru, wpłacona zaliczka i kwota do zapłaty. Klient okazuje go przy odbiorze.</li>
            <li><strong>Dane salonu</strong> z ustawień programu.</li>
          </ul>
        </Section>

        <div className="mt-12 max-w-4xl">
          <Screenshot name="wydruk" alt="Wydruk zlecenia na okulary z częścią dla salonu i odcinkiem dla klienta" />
        </div>

        <Section title="Formaty: A5 i koperta C5">
          <p>
            Wybierasz format A5 albo kopertę C5. Koperta C5 pasuje do przechowywania zlecenia razem z dokumentami klienta.
          </p>
        </Section>

        <Section title="Dane salonu wpisujesz raz">
          <p>
            Nazwę i dane salonu wpisujesz w ustawieniach. Program wstawia je na każdy wydruk. Nie wpisujesz ich przy każdym zleceniu.
          </p>
          <p>
            Wydruk powstaje ze zlecenia. Więcej o formularzu:{' '}
            <Link href="/funkcje/zlecenia-okularowe">zlecenia na okulary</Link>.
          </p>
        </Section>

        <FaqList items={FAQ} />

        <RelatedLinks
          items={[
            { href: '/funkcje/zlecenia-okularowe', title: 'Zlecenia na okulary', desc: 'Formularz z receptą, oprawką i szkłami.' },
            { href: '/poradnik/zlecenia-na-okulary-bez-papieru', title: 'Zlecenia bez papieru', desc: 'Poradnik: jak przejść z zeszytu na program.' },
            { href: '/funkcje/karta-klienta', title: 'Karta klienta', desc: 'Historia wizyt i zleceń klienta.' },
            { href: '/program-dla-optyka', title: 'Program dla optyka', desc: 'Wszystkie funkcje OptykCRM w jednym miejscu.' },
          ]}
        />

        <CtaBox />
      </article>
    </PageShell>
  );
}
