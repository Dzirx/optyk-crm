import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { AnswerBox, CtaBox, FaqList, RelatedLinks, Section } from '@/components/marketing/blocks';
import { Screenshot } from '@/components/marketing/screenshot';
import { JsonLd } from '@/components/marketing/json-ld';
import { breadcrumbLd, faqLd, type FaqItem } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';

const PATH = '/funkcje/magazyn-optyczny';
const TITLE = 'Magazyn w salonie optycznym — program dla optyka';
const DESC =
  'Magazyn optyczny w OptykCRM: oprawki, szkła, soczewki i akcesoria. Stan zmienia się razem ze zleceniami. Jest historia ruchów i inwentaryzacja.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl(PATH), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

const FAQ: FaqItem[] = [
  {
    q: 'Jakie towary można prowadzić w magazynie?',
    a: 'Oprawki, szkła, soczewki kontaktowe i akcesoria.',
  },
  {
    q: 'Czy stan magazynu zmienia się sam?',
    a: 'Tak. Gdy zapiszesz zlecenie z towarem z magazynu, stan się zmniejsza. Gdy usuniesz zlecenie, towar wraca na stan.',
  },
  {
    q: 'Czy program zapisuje historię ruchów magazynowych?',
    a: 'Tak. Program zapisuje każdą zmianę stanu. Widzisz, kiedy stan się zmienił, jaki był rodzaj zmiany i notatkę, jeśli ją dodano.',
  },
  {
    q: 'Co zrobić, gdy brakuje towaru na stanie?',
    a: 'W zleceniu oznaczasz element jako „do zamówienia”. Lista zleceń pokazuje, na co salon jeszcze czeka.',
  },
  {
    q: 'Czy w programie można zrobić inwentaryzację?',
    a: 'Tak. Program ma inwentaryzację (spis z natury) z wydrukiem. Więcej znajdziesz na stronie o inwentaryzacji.',
  },
];

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={[breadcrumbLd([{ name: 'Funkcje', path: '/funkcje' }, { name: 'Magazyn optyczny', path: PATH }]), faqLd(FAQ)]} />
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Funkcje', href: '/funkcje' }, { label: 'Magazyn optyczny' }]} />
        <PageHeading eyebrow="Funkcje" title="Jaki program do magazynu w salonie optycznym?" />
        <AnswerBox>
          OptykCRM ma magazyn dla salonu optycznego: oprawki, szkła, soczewki i akcesoria. Stan zmniejsza się przy zapisie zlecenia i
          wraca po jego usunięciu. Program zapisuje historię ruchów i pozwala zrobić inwentaryzację.
        </AnswerBox>

        <Section title="Co możesz prowadzić w magazynie">
          <ul>
            <li><strong>Oprawki</strong> z magazynu salonu.</li>
            <li><strong>Szkła</strong> do okularów.</li>
            <li><strong>Soczewki</strong> kontaktowe.</li>
            <li><strong>Akcesoria</strong> i inne towary. Kategorię nazywasz sam.</li>
          </ul>
        </Section>

        <div className="mt-12 max-w-4xl">
          <Screenshot name="magazyn" alt="Lista towarów w magazynie salonu optycznego w OptykCRM" />
        </div>

        <Section title="Stan zmienia się razem ze zleceniami">
          <p>
            W zleceniu wybierasz oprawkę albo szkła z magazynu. Gdy zapiszesz zlecenie, stan towaru się zmniejsza. Gdy usuniesz zlecenie,
            towar wraca na stan. Nie musisz poprawiać stanu ręcznie.
          </p>
          <p>
            Gdy towaru nie ma, oznaczasz element jako „do zamówienia”. Więcej o zleceniach:{' '}
            <Link href="/funkcje/zlecenia-okularowe">zlecenia na okulary</Link>.
          </p>
        </Section>

        <Section title="Historia ruchów magazynowych">
          <p>
            Program zapisuje każdą zmianę stanu. Dzięki temu widzisz, kiedy towar ubył i kiedy wrócił. Łatwiej wyjaśnić różnicę między
            stanem w programie a stanem na półce.
          </p>
        </Section>

        <Section title="Inwentaryzacja">
          <p>
            Program ma inwentaryzację (spis z natury) z wydrukiem. Szczegóły są na stronie{' '}
            <Link href="/funkcje/inwentaryzacja">inwentaryzacja w programie</Link>.
          </p>
        </Section>

        <FaqList items={FAQ} />

        <RelatedLinks
          items={[
            { href: '/funkcje/inwentaryzacja', title: 'Inwentaryzacja', desc: 'Spis z natury z wydrukiem.' },
            { href: '/funkcje/zlecenia-okularowe', title: 'Zlecenia na okulary', desc: 'Zlecenie zmienia stan magazynu.' },
            { href: '/poradnik/inwentaryzacja-w-salonie-optycznym', title: 'Inwentaryzacja w salonie', desc: 'Poradnik: jak przygotować spis z natury.' },
            { href: '/program-dla-optyka', title: 'Program dla optyka', desc: 'Wszystkie funkcje OptykCRM w jednym miejscu.' },
          ]}
        />

        <CtaBox />
      </article>
    </PageShell>
  );
}
