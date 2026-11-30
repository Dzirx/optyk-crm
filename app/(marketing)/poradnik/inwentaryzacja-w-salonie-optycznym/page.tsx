import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { AnswerBox, CtaBox, FaqList, RelatedLinks, Section } from '@/components/marketing/blocks';
import { Screenshot } from '@/components/marketing/screenshot';
import { JsonLd } from '@/components/marketing/json-ld';
import { articleLd, breadcrumbLd, faqLd, type FaqItem } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';
import { getArticle } from '../articles';

const SLUG = 'inwentaryzacja-w-salonie-optycznym';
const PATH = `/poradnik/${SLUG}`;
const { title: TITLE, description: DESC, datePublished } = getArticle(SLUG);

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl(PATH), type: 'article', publishedTime: datePublished, siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

const FAQ: FaqItem[] = [
  {
    q: 'Jak często robić inwentaryzację w salonie optycznym?',
    a: 'Obowiązki i terminy zależą od przepisów i od zasad księgowych Twojej firmy. Zapytaj o to księgową lub księgowego. Poza spisem rocznym możesz liczyć wybrane grupy towaru częściej.',
  },
  {
    q: 'Co zrobić, gdy stan w programie różni się od stanu na półce?',
    a: 'Policz towar jeszcze raz. Sprawdź ostatnie zlecenia i historię ruchów magazynowych. Dopiero potem popraw stan i zapisz przyczynę różnicy.',
  },
  {
    q: 'Czy w czasie spisu można sprzedawać?',
    a: 'Najlepiej zrobić spis, gdy salon jest zamknięty. Jeśli to niemożliwe, zapisuj wszystkie sprzedaże i zlecenia z godziną. Dzięki temu uwzględnisz je w wyniku.',
  },
  {
    q: 'Czy OptykCRM drukuje arkusz spisu?',
    a: 'Tak. Program ma inwentaryzację (spis z natury) z wydrukiem. Arkusz pokazuje stan magazynu na moment zamknięcia spisu.',
  },
];

export default function Page() {
  return (
    <PageShell>
      <JsonLd
        data={[
          breadcrumbLd([{ name: 'Poradnik', path: '/poradnik' }, { name: 'Inwentaryzacja', path: PATH }]),
          articleLd({ title: TITLE, description: DESC, path: PATH, datePublished }),
          faqLd(FAQ),
        ]}
      />
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Poradnik', href: '/poradnik' }, { label: 'Inwentaryzacja' }]} />
        <PageHeading eyebrow="Poradnik" title={TITLE} />
        <p className="mt-4 text-sm text-white/45">
          <time dateTime={datePublished}>Opublikowano: 30 listopada 2026 r.</time>
        </p>
        <AnswerBox>
          Inwentaryzacja to porównanie stanu w programie ze stanem na półkach. Przygotuj magazyn, policz towar grupami i wyjaśnij każdą
          różnicę. W OptykCRM masz spis z natury z wydrukiem i historię ruchów magazynowych.
        </AnswerBox>

        <Section title="Po co robić inwentaryzację">
          <ul>
            <li>Widzisz, czego naprawdę masz w salonie.</li>
            <li>Znajdujesz błędy w zapisach, na przykład pominięty zakup albo zlecenie.</li>
            <li>Wiesz, co zamówić u dostawców.</li>
          </ul>
          <p>Zasady formalne spisu zależą od przepisów. Ustal je z księgową lub księgowym.</p>
        </Section>

        <Section title="Krok po kroku: jak przeprowadzić spis">
          <ol>
            <li><strong>Wybierz termin.</strong> Najlepiej, gdy salon jest zamknięty. Powiadom pracowników z wyprzedzeniem.</li>
            <li><strong>Uporządkuj magazyn.</strong> Odłóż oprawki, szkła, soczewki i akcesoria na swoje miejsca. Zbierz towar rozrzucony po salonie.</li>
            <li><strong>Zakończ bieżące zapisy.</strong> Zapisz wszystkie zlecenia i dostawy przed rozpoczęciem liczenia.</li>
            <li><strong>Licz grupami.</strong> Oprawki, szkła, soczewki, akcesoria. Jedna osoba liczy, druga zapisuje.</li>
            <li><strong>Zapisz wynik.</strong> Wpisz policzoną ilość przy każdej pozycji.</li>
            <li><strong>Wyjaśnij różnice.</strong> Policz sporne pozycje jeszcze raz. Sprawdź zlecenia i ruchy magazynowe.</li>
            <li><strong>Zamknij spis.</strong> Zachowaj wydruk arkusza razem z dokumentami salonu.</li>
          </ol>
        </Section>

        <Section title="Częste przyczyny różnic">
          <ul>
            <li>Zlecenie zapisano po wydaniu okularów, a nie przed.</li>
            <li>Oprawka klienta została wpisana jako oprawka z magazynu.</li>
            <li>Dostawa nie trafiła do programu.</li>
            <li>Towar leży w innym miejscu, na przykład w pracowni albo w gablocie.</li>
          </ul>
        </Section>

        <div className="mt-12 max-w-4xl">
          <Screenshot name="magazyn" alt="Magazyn w OptykCRM z oprawkami, szkłami i akcesoriami" />
        </div>

        <Section title="Jak pomaga OptykCRM">
          <p>
            Magazyn w OptykCRM obejmuje oprawki, szkła, soczewki i akcesoria. Stan zmniejsza się przy zapisie zlecenia i wraca po jego
            usunięciu. Dzięki temu stan w programie jest bliski stanowi na półce.
          </p>
          <ul>
            <li>Inwentaryzacja (spis z natury) ma wydruk arkusza.</li>
            <li>Arkusz pokazuje stan magazynu na moment zamknięcia spisu.</li>
            <li>Historia ruchów magazynowych pomaga znaleźć przyczynę różnicy.</li>
          </ul>
          <p>
            Więcej: <Link href="/funkcje/inwentaryzacja">inwentaryzacja</Link> oraz{' '}
            <Link href="/funkcje/magazyn-optyczny">magazyn optyczny</Link>.
          </p>
        </Section>

        <FaqList items={FAQ} />

        <RelatedLinks
          items={[
            { href: '/funkcje/inwentaryzacja', title: 'Inwentaryzacja', desc: 'Spis z natury z wydrukiem arkusza.' },
            { href: '/funkcje/magazyn-optyczny', title: 'Magazyn optyczny', desc: 'Oprawki, szkła, soczewki i akcesoria.' },
            { href: '/poradnik/zlecenia-na-okulary-bez-papieru', title: 'Zlecenia bez papieru', desc: 'Poradnik: jak przejść z zeszytu na program.' },
            { href: '/program-dla-optyka', title: 'Program dla optyka', desc: 'Wszystkie funkcje OptykCRM w jednym miejscu.' },
          ]}
        />

        <CtaBox />
      </article>
    </PageShell>
  );
}
