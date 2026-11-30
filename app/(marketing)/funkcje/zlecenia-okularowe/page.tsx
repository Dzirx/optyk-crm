// WZÓR strony informacyjnej (SEO/AEO). Inne strony funkcji i poradniki mają ten sam układ:
// metadata → JSON-LD (okruszki + FAQ) → nagłówek → AnswerBox → sekcje → zrzut → FAQ → linki → CTA.
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { AnswerBox, CtaBox, FaqList, RelatedLinks, Section } from '@/components/marketing/blocks';
import { Screenshot } from '@/components/marketing/screenshot';
import { JsonLd } from '@/components/marketing/json-ld';
import { breadcrumbLd, faqLd, type FaqItem } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';

const PATH = '/funkcje/zlecenia-okularowe';
const TITLE = 'Zlecenia na okulary z receptą — program dla optyka';
const DESC =
  'Zlecenie na okulary w OptykCRM: recepta OP/OL (SPH, CYL, oś, ADD, PD), oprawka, szkła, usługa, zaliczka i kwota do zapłaty liczone automatycznie.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl(PATH), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

const FAQ: FaqItem[] = [
  {
    q: 'Jakie rodzaje zleceń obsługuje OptykCRM?',
    a: 'Okulary do dali, okulary do bliży, okulary progresywne i soczewki kontaktowe. Dla okularów progresywnych program pokazuje dwie tabele recepty: do dali oraz do bliży z wartością ADD.',
  },
  {
    q: 'Czy program sam liczy kwotę do zapłaty?',
    a: 'Tak. Program sumuje ceny oprawki, szkieł i usług, odejmuje zaliczkę i pokazuje kwotę do zapłaty przy odbiorze.',
  },
  {
    q: 'Czy mogę nadać własny numer zlecenia?',
    a: 'Tak. Jeśli pole numeru zostanie puste, program nada numer automatycznie w formacie ZL/rok/numer, na przykład ZL/2026/001.',
  },
  {
    q: 'Co jeśli szkieł albo oprawki nie ma na stanie?',
    a: 'Oznaczasz element jako „do zamówienia”. Lista zleceń pokazuje, na które elementy salon jeszcze czeka.',
  },
  {
    q: 'Czy klient może przynieść własną oprawkę?',
    a: 'Tak. W zleceniu zaznaczasz oprawkę klienta. Wtedy program nie pobiera oprawki z magazynu.',
  },
];

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={[breadcrumbLd([{ name: 'Funkcje', path: '/funkcje' }, { name: 'Zlecenia na okulary', path: PATH }]), faqLd(FAQ)]} />
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Funkcje', href: '/funkcje' }, { label: 'Zlecenia na okulary' }]} />
        <PageHeading eyebrow="Funkcje" title="Jak prowadzić zlecenia na okulary z receptą w programie?" />
        <AnswerBox>
          W OptykCRM zlecenie na okulary to jeden formularz: recepta dla oka prawego i lewego, oprawka, szkła i usługi. Program sam liczy
          sumę, zaliczkę i kwotę do zapłaty. Gotowe zlecenie drukujesz dla salonu i dla klienta.
        </AnswerBox>

        <Section title="Co zawiera zlecenie">
          <ul>
            <li><strong>Recepta</strong> osobno dla oka prawego (OP) i lewego (OL): SPH, CYL, oś, ADD i PD.</li>
            <li><strong>Rodzaj</strong>: okulary do dali, do bliży, progresywne albo soczewki kontaktowe.</li>
            <li><strong>Oprawka</strong> z magazynu albo oprawka klienta.</li>
            <li><strong>Szkła</strong> osobno dla każdego oka, z nazwą i ceną.</li>
            <li><strong>Usługi</strong>, na przykład montaż szkieł, oraz ilość.</li>
            <li><strong>Zaliczka</strong> i <strong>kwota do zapłaty</strong>, liczone automatycznie.</li>
          </ul>
        </Section>

        <div className="mt-12 max-w-4xl">
          <Screenshot name="zlecenie" alt="Formularz zlecenia na okulary z receptą, oprawką i szkłami w OptykCRM" />
        </div>

        <Section title="Statusy: od przyjęcia do odbioru">
          <p>
            Każde zlecenie ma status. Na liście zleceń widzisz, które okulary są w realizacji, które są gotowe, a które klient już
            odebrał. Gdy brakuje szkieł albo oprawki, oznaczasz element jako „do zamówienia”.
          </p>
          <p>
            Po odbiorze okularów możesz jednym kliknięciem wysłać klientowi SMS z prośbą o opinię w Google. Więcej:{' '}
            <Link href="/funkcje/sms-przypomnienia-i-opinie">SMS-y i opinie</Link>.
          </p>
        </Section>

        <Section title="Zlecenie a magazyn">
          <p>
            Gdy wybierasz w zleceniu oprawkę albo szkła z magazynu, stan zmniejsza się przy zapisie. Gdy usuniesz zlecenie, towar wraca na
            stan. Więcej: <Link href="/funkcje/magazyn-optyczny">magazyn optyczny</Link>.
          </p>
        </Section>

        <FaqList items={FAQ} />

        <RelatedLinks
          items={[
            { href: '/funkcje/wydruk-zlecenia', title: 'Wydruk zlecenia', desc: 'Część dla salonu i odcinek dla klienta na jednej kartce.' },
            { href: '/funkcje/magazyn-optyczny', title: 'Magazyn optyczny', desc: 'Stan oprawek i szkieł zmienia się razem ze zleceniami.' },
            { href: '/poradnik/zlecenia-na-okulary-bez-papieru', title: 'Zlecenia bez papieru', desc: 'Poradnik: jak przejść z zeszytu na program.' },
            { href: '/program-dla-optyka', title: 'Program dla optyka', desc: 'Wszystkie funkcje OptykCRM w jednym miejscu.' },
          ]}
        />

        <CtaBox />
      </article>
    </PageShell>
  );
}
