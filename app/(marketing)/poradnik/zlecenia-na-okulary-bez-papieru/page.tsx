import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { AnswerBox, CtaBox, FaqList, RelatedLinks, Section } from '@/components/marketing/blocks';
import { Screenshot } from '@/components/marketing/screenshot';
import { JsonLd } from '@/components/marketing/json-ld';
import { articleLd, breadcrumbLd, faqLd, type FaqItem } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';
import { getArticle } from '../articles';

const SLUG = 'zlecenia-na-okulary-bez-papieru';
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
    q: 'Czy muszę całkiem zrezygnować z papieru?',
    a: 'Nie. Zlecenie prowadzisz w programie, a papier drukujesz tylko wtedy, gdy jest potrzebny. OptykCRM drukuje zlecenie na A5 albo na kopercie C5.',
  },
  {
    q: 'Co zapisać w zleceniu na okulary?',
    a: 'Dane klienta, receptę osobno dla oka prawego i lewego, oprawkę, szkła, usługę i ilość. Dodaj też zaliczkę. Program liczy sumę i kwotę do zapłaty.',
  },
  {
    q: 'Jak przenieść stare zlecenia z zeszytu?',
    a: 'Nie przenoś wszystkiego naraz. Zacznij od nowych zleceń. Stare zlecenia dopisuj wtedy, gdy klient wraca do salonu.',
  },
  {
    q: 'Jak pilnować, na co czekam od dostawcy?',
    a: 'W OptykCRM oznaczasz brakujący element zlecenia jako „do zamówienia”. Na liście widzisz, na które szkła albo oprawki salon jeszcze czeka.',
  },
];

export default function Page() {
  return (
    <PageShell>
      <JsonLd
        data={[
          breadcrumbLd([{ name: 'Poradnik', path: '/poradnik' }, { name: 'Zlecenia bez papieru', path: PATH }]),
          articleLd({ title: TITLE, description: DESC, path: PATH, datePublished }),
          faqLd(FAQ),
        ]}
      />
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Poradnik', href: '/poradnik' }, { label: 'Zlecenia bez papieru' }]} />
        <PageHeading eyebrow="Poradnik" title={TITLE} />
        <p className="mt-4 text-sm text-white/45">
          <time dateTime={datePublished}>Opublikowano: 30 listopada 2026 r.</time>
        </p>
        <AnswerBox>
          Zapisuj każde zlecenie w jednym miejscu: klient, recepta, oprawka, szkła, zaliczka i status. Wtedy nic się nie gubi, a kwotę do
          zapłaty liczy program. W OptykCRM zlecenie można też wydrukować dla salonu i dla klienta.
        </AnswerBox>

        <Section title="Dlaczego zeszyt sprawia kłopot">
          <ul>
            <li>Recepty trudno znaleźć, gdy klient wraca po dłuższym czasie.</li>
            <li>Zeszyt widzi jedna osoba naraz.</li>
            <li>Kwoty trzeba liczyć ręcznie, więc łatwo o błąd.</li>
            <li>Nie wiadomo, które okulary są gotowe, a na które salon czeka.</li>
          </ul>
        </Section>

        <Section title="Krok po kroku: jak przejść na zlecenia w programie">
          <ol>
            <li><strong>Zapisz klienta.</strong> Imię, nazwisko, telefon. E-mail jest opcjonalny.</li>
            <li><strong>Wpisz receptę.</strong> Osobno dla oka prawego (OP) i lewego (OL): SPH, CYL, oś, ADD i PD. Sprawdź wartości jeszcze raz.</li>
            <li><strong>Wybierz rodzaj okularów.</strong> Do dali, do bliży, progresywne albo soczewki kontaktowe.</li>
            <li><strong>Dodaj oprawkę i szkła.</strong> Oprawka może być z magazynu albo od klienta. Szkła wybierasz osobno dla każdego oka.</li>
            <li><strong>Dodaj usługę i zaliczkę.</strong> Na przykład montaż szkieł. Wpisz zaliczkę, którą klient wpłacił.</li>
            <li><strong>Ustaw status.</strong> Zmieniaj go, gdy zlecenie idzie dalej: w realizacji, gotowe, odebrane.</li>
          </ol>
        </Section>

        <div className="mt-12 max-w-4xl">
          <Screenshot name="zlecenie" alt="Formularz zlecenia na okulary w OptykCRM" />
        </div>

        <Section title="Dobre nawyki w pracy ze zleceniami">
          <ul>
            <li>Wpisuj zlecenie przy kliencie, nie po zamknięciu salonu.</li>
            <li>Czytaj receptę na głos razem z klientem.</li>
            <li>Zmieniaj status od razu, gdy okulary są gotowe.</li>
            <li>Dzwoń do klienta lub wysyłaj wiadomość, gdy okulary czekają na odbiór.</li>
            <li>Chroń dostęp do programu hasłem i nie udostępniaj konta osobom z zewnątrz.</li>
          </ul>
        </Section>

        <Section title="Jak pomaga OptykCRM">
          <p>
            Numer zlecenia nadaje program, w formacie ZL/rok/numer, na przykład ZL/2026/001. Możesz też wpisać własny numer. Program
            liczy sumę, zaliczkę i kwotę do zapłaty. Elementy, na które czekasz, oznaczasz jako „do zamówienia”.
          </p>
          <p>
            Gdy potrzebujesz papieru, drukujesz zlecenie na A5 albo na kopercie C5. Wydruk ma część dla salonu (umowa-zlecenie z receptą)
            i odcinek dla klienta. Dane salonu program bierze z ustawień.
          </p>
          <p>
            Więcej: <Link href="/funkcje/zlecenia-okularowe">zlecenia na okulary</Link> oraz{' '}
            <Link href="/funkcje/wydruk-zlecenia">wydruk zlecenia</Link>.
          </p>
        </Section>

        <FaqList items={FAQ} />

        <RelatedLinks
          items={[
            { href: '/funkcje/zlecenia-okularowe', title: 'Zlecenia na okulary', desc: 'Recepta, oprawka, szkła, zaliczka i statusy.' },
            { href: '/funkcje/wydruk-zlecenia', title: 'Wydruk zlecenia', desc: 'Część dla salonu i odcinek dla klienta.' },
            { href: '/poradnik/inwentaryzacja-w-salonie-optycznym', title: 'Inwentaryzacja', desc: 'Poradnik: jak zrobić spis z natury.' },
            { href: '/program-dla-optyka', title: 'Program dla optyka', desc: 'Wszystkie funkcje OptykCRM w jednym miejscu.' },
          ]}
        />

        <CtaBox />
      </article>
    </PageShell>
  );
}
