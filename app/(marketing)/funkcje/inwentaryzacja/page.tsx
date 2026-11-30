import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { AnswerBox, CtaBox, FaqList, RelatedLinks, Section } from '@/components/marketing/blocks';
import { JsonLd } from '@/components/marketing/json-ld';
import { breadcrumbLd, faqLd, type FaqItem } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';

const PATH = '/funkcje/inwentaryzacja';
const TITLE = 'Inwentaryzacja w salonie optycznym — OptykCRM';
const DESC =
  'Inwentaryzacja (spis z natury) w OptykCRM: program ma wydruk do spisu, a magazyn zapisuje historię ruchów. Sprawdź, jak przygotować spis.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl(PATH), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

const FAQ: FaqItem[] = [
  {
    q: 'Czy OptykCRM ma inwentaryzację?',
    a: 'Tak. Program ma inwentaryzację (spis z natury) z wydrukiem.',
  },
  {
    q: 'Jakie towary obejmuje spis?',
    a: 'Towary z magazynu: oprawki, szkła, soczewki i akcesoria.',
  },
  {
    q: 'Czy program pokazuje historię zmian stanu?',
    a: 'Tak. Magazyn zapisuje historię ruchów. Możesz sprawdzić, kiedy stan się zmienił.',
  },
  {
    q: 'Czy zlecenia wpływają na stan w programie?',
    a: 'Tak. Stan zmniejsza się przy zapisie zlecenia i wraca po jego usunięciu. Stan w programie jest więc zgodny ze zleceniami.',
  },
];

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={[breadcrumbLd([{ name: 'Funkcje', path: '/funkcje' }, { name: 'Inwentaryzacja', path: PATH }]), faqLd(FAQ)]} />
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Funkcje', href: '/funkcje' }, { label: 'Inwentaryzacja' }]} />
        <PageHeading eyebrow="Funkcje" title="Jak zrobić inwentaryzację w salonie optycznym?" />
        <AnswerBox>
          OptykCRM ma inwentaryzację (spis z natury) z wydrukiem. Stan magazynu zmienia się razem ze zleceniami, a program zapisuje
          historię ruchów. Dzięki temu łatwiej porównać stan w programie ze stanem na półce.
        </AnswerBox>

        <Section title="Co daje inwentaryzacja w programie">
          <ul>
            <li><strong>Spis z natury</strong> dla towarów z magazynu.</li>
            <li><strong>Wydruk</strong> do pracy z towarem w ręku.</li>
            <li><strong>Historia ruchów</strong>, która pomaga wyjaśnić różnice.</li>
          </ul>
        </Section>

        <Section title="Stan zgodny ze zleceniami">
          <p>
            Gdy zapiszesz zlecenie z towarem z magazynu, stan się zmniejsza. Gdy usuniesz zlecenie, towar wraca na stan. Spis zaczynasz
            więc od aktualnych danych. Więcej:{' '}
            <Link href="/funkcje/magazyn-optyczny">magazyn optyczny</Link>.
          </p>
        </Section>

        <Section title="Jak się przygotować">
          <p>
            Ogólne porady o spisie z natury są w poradniku:{' '}
            <Link href="/poradnik/inwentaryzacja-w-salonie-optycznym">inwentaryzacja w salonie optycznym</Link>.
          </p>
        </Section>

        <FaqList items={FAQ} />

        <RelatedLinks
          items={[
            { href: '/funkcje/magazyn-optyczny', title: 'Magazyn optyczny', desc: 'Oprawki, szkła, soczewki i akcesoria.' },
            { href: '/poradnik/inwentaryzacja-w-salonie-optycznym', title: 'Poradnik o inwentaryzacji', desc: 'Jak przygotować spis z natury.' },
            { href: '/funkcje/zlecenia-okularowe', title: 'Zlecenia na okulary', desc: 'Zlecenie zmienia stan magazynu.' },
            { href: '/program-dla-optyka', title: 'Program dla optyka', desc: 'Wszystkie funkcje OptykCRM w jednym miejscu.' },
          ]}
        />

        <CtaBox />
      </article>
    </PageShell>
  );
}
