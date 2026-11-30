import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { AnswerBox, CtaBox, FaqList, RelatedLinks, Section } from '@/components/marketing/blocks';
import { Screenshot } from '@/components/marketing/screenshot';
import { JsonLd } from '@/components/marketing/json-ld';
import { articleLd, breadcrumbLd, faqLd, type FaqItem } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';
import { getArticle } from '../articles';

const SLUG = 'jak-ograniczyc-nieodbyte-wizyty';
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
    q: 'Kiedy najlepiej wysłać przypomnienie o wizycie?',
    a: 'Wyślij je z wyprzedzeniem, które pozwala klientowi zmienić plany. Dobrze działa przypomnienie na dzień przed wizytą. Ustal ten czas w salonie i trzymaj się go.',
  },
  {
    q: 'Czy mogę wysłać SMS każdemu klientowi?',
    a: 'Wysyłaj SMS tylko klientom, którzy się na to zgodzili. W OptykCRM przy kliencie zapisujesz zgodę na SMS. W sprawach zgód skonsultuj się ze specjalistą od ochrony danych.',
  },
  {
    q: 'Co zrobić, gdy klient i tak nie przyjdzie?',
    a: 'Zadzwoń lub wyślij krótką wiadomość z propozycją nowego terminu. Nie wyrażaj pretensji. Zapisz nowy termin od razu w kalendarzu wizyt.',
  },
  {
    q: 'Czy OptykCRM wysyła przypomnienia sam?',
    a: 'Tak. Po zapisaniu wizyty program wysyła przypomnienie SMS automatycznie. Wysyłka działa przez Twoje konto w SMSAPI.pl lub SMSPlanet.',
  },
];

export default function Page() {
  return (
    <PageShell>
      <JsonLd
        data={[
          breadcrumbLd([{ name: 'Poradnik', path: '/poradnik' }, { name: 'Nieodbyte wizyty', path: PATH }]),
          articleLd({ title: TITLE, description: DESC, path: PATH, datePublished }),
          faqLd(FAQ),
        ]}
      />
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Poradnik', href: '/poradnik' }, { label: 'Nieodbyte wizyty' }]} />
        <PageHeading eyebrow="Poradnik" title={TITLE} />
        <p className="mt-4 text-sm text-white/45">
          <time dateTime={datePublished}>Opublikowano: 30 listopada 2026 r.</time>
        </p>
        <AnswerBox>
          Klienci rzadziej nie przychodzą, gdy dostają przypomnienie i mogą łatwo zmienić termin. Zapisuj wizyty w jednym kalendarzu,
          zbieraj numery telefonów i wysyłaj SMS przed wizytą. W OptykCRM program robi to automatycznie.
        </AnswerBox>

        <Section title="Dlaczego klienci nie przychodzą">
          <p>Najczęściej powód jest prosty. Klient zapomniał albo nie wiedział, jak odwołać wizytę. Rzadko robi to złośliwie.</p>
          <ul>
            <li>Termin ustalono dawno temu i nikt go nie przypomniał.</li>
            <li>Klient nie ma numeru salonu, żeby zmienić termin.</li>
            <li>Termin zapisano tylko w zeszycie, więc nikt nie sprawdza go przed wizytą.</li>
          </ul>
        </Section>

        <Section title="Krok po kroku: jak ograniczyć nieodbyte wizyty">
          <ol>
            <li><strong>Zapisuj dane kontaktowe.</strong> Przy każdej wizycie zapisz telefon klienta i sprawdź, czy jest poprawny.</li>
            <li><strong>Pytaj o zgodę na SMS.</strong> Zapisz ją przy kliencie. Wysyłaj wiadomości tylko za zgodą.</li>
            <li><strong>Używaj jednego kalendarza.</strong> Wszyscy w salonie widzą te same terminy. Nie ma wizyt „w głowie”.</li>
            <li><strong>Wysyłaj przypomnienie.</strong> Krótki SMS z datą, godziną i nazwą salonu wystarczy.</li>
            <li><strong>Podaj sposób odwołania.</strong> Napisz w SMS, pod jakim numerem klient zmieni termin.</li>
            <li><strong>Zwalniaj terminy.</strong> Gdy klient odwoła wizytę, zaproponuj termin kolejnej osobie.</li>
          </ol>
        </Section>

        <Section title="Jak napisać dobre przypomnienie">
          <p>Pisz krótko. Dodaj imię klienta, dzień, godzinę i nazwę salonu. Podaj numer telefonu do zmiany terminu.</p>
          <ul>
            <li>Nie pisz długich wiadomości.</li>
            <li>Nie dodawaj reklam do przypomnienia.</li>
            <li>Użyj uprzejmego, spokojnego tonu.</li>
          </ul>
        </Section>

        <div className="mt-12 max-w-4xl">
          <Screenshot name="wizyty" alt="Lista wizyt w OptykCRM z terminami klientów" />
        </div>

        <Section title="Jak pomaga OptykCRM">
          <p>
            W OptykCRM zapisujesz wizytę przy karcie klienta. Program wysyła przypomnienie SMS automatycznie. Sprawdza, czy są
            wiadomości do wysłania, co 5 minut. Wiadomości wychodzą z Twojego konta w SMSAPI.pl lub SMSPlanet.
          </p>
          <ul>
            <li>Szablon SMS ma pola, na przykład imię klienta i termin wizyty.</li>
            <li>Każda wiadomość ma status: wysłana albo błąd. Przy błędzie program ponawia wysyłkę.</li>
            <li>Dane klienta (telefon, zgoda na SMS, historia wizyt) są w jednej karcie.</li>
          </ul>
          <p>
            Więcej: <Link href="/funkcje/sms-przypomnienia-i-opinie">SMS-y i opinie</Link> oraz{' '}
            <Link href="/funkcje/karta-klienta">karta klienta</Link>.
          </p>
        </Section>

        <FaqList items={FAQ} />

        <RelatedLinks
          items={[
            { href: '/funkcje/sms-przypomnienia-i-opinie', title: 'SMS-y i opinie', desc: 'Automatyczne przypomnienia o wizytach i prośby o opinię.' },
            { href: '/funkcje/karta-klienta', title: 'Karta klienta', desc: 'Telefon, zgoda na SMS, historia wizyt i zleceń.' },
            { href: '/poradnik/jak-zbierac-opinie-google-salon-optyczny', title: 'Opinie w Google', desc: 'Poradnik: jak prosić klientów o opinię.' },
            { href: '/program-dla-optyka', title: 'Program dla optyka', desc: 'Wszystkie funkcje OptykCRM w jednym miejscu.' },
          ]}
        />

        <CtaBox />
      </article>
    </PageShell>
  );
}
