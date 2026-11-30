import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { AnswerBox, CtaBox, FaqList, RelatedLinks, Section } from '@/components/marketing/blocks';
import { Screenshot } from '@/components/marketing/screenshot';
import { JsonLd } from '@/components/marketing/json-ld';
import { breadcrumbLd, faqLd, type FaqItem } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';

const PATH = '/funkcje/karta-klienta';
const TITLE = 'Karta klienta salonu optycznego — OptykCRM';
const DESC =
  'Karta klienta w OptykCRM: imię, nazwisko, telefon, e-mail, zgoda na SMS oraz historia wizyt i zleceń. Dane salonów są od siebie oddzielone.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl(PATH), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

const FAQ: FaqItem[] = [
  {
    q: 'Jakie dane są w karcie klienta?',
    a: 'Imię, nazwisko, telefon, e-mail (opcjonalnie) i zgoda na SMS. Karta pokazuje też historię wizyt i zleceń klienta.',
  },
  {
    q: 'Czy e-mail klienta jest wymagany?',
    a: 'Nie. E-mail jest opcjonalny. Telefon jest wymagany. Na ten numer program wysyła SMS-y.',
  },
  {
    q: 'Do czego służy zgoda na SMS?',
    a: 'Zapisujesz w karcie, czy klient zgodził się na SMS. Dzięki temu wiesz, do kogo możesz wysyłać wiadomości.',
  },
  {
    q: 'Czy widzę wcześniejsze zlecenia klienta?',
    a: 'Tak. Karta pokazuje historię zleceń. Możesz sprawdzić, jakie okulary klient zamawiał wcześniej.',
  },
  {
    q: 'Czy inne salony widzą moich klientów?',
    a: 'Nie. Dane każdego salonu są oddzielone od danych innych salonów.',
  },
];

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={[breadcrumbLd([{ name: 'Funkcje', path: '/funkcje' }, { name: 'Karta klienta', path: PATH }]), faqLd(FAQ)]} />
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Funkcje', href: '/funkcje' }, { label: 'Karta klienta' }]} />
        <PageHeading eyebrow="Funkcje" title="Jak prowadzić kartotekę klientów w salonie optycznym?" />
        <AnswerBox>
          W OptykCRM każdy klient ma kartę: imię, nazwisko, telefon, e-mail i zgodę na SMS. W karcie widzisz historię wizyt i zleceń.
          Dane Twojego salonu są oddzielone od danych innych salonów.
        </AnswerBox>

        <Section title="Co jest w karcie klienta">
          <ul>
            <li><strong>Dane kontaktowe</strong>: imię, nazwisko, telefon.</li>
            <li><strong>E-mail</strong>, jeśli klient go poda (pole opcjonalne).</li>
            <li><strong>Zgoda na SMS</strong>.</li>
            <li><strong>Historia wizyt</strong> klienta.</li>
            <li><strong>Historia zleceń</strong> klienta.</li>
          </ul>
        </Section>

        <div className="mt-12 max-w-4xl">
          <Screenshot name="klienci" alt="Lista klientów salonu optycznego w OptykCRM" />
        </div>

        <Section title="Od karty do wizyty i zlecenia">
          <p>
            Z listy klientów przechodzisz do wizyt wybranego klienta. Program pamięta wcześniejsze wizyty i zlecenia. Nie szukasz ich w
            zeszycie.
          </p>
          <p>
            Telefon i zgoda z karty służą do wysyłania wiadomości. Więcej:{' '}
            <Link href="/funkcje/sms-przypomnienia-i-opinie">SMS-y i opinie</Link>.
          </p>
        </Section>

        <Section title="Ochrona danych">
          <p>
            Dane salonów są od siebie oddzielone. Połączenie jest szyfrowane (HTTPS), a hasła są zapisane jako skrót. Serwer stoi w UE
            (Hetzner, Helsinki). Program nie używa analityki ani reklam.
          </p>
        </Section>

        <FaqList items={FAQ} />

        <RelatedLinks
          items={[
            { href: '/funkcje/zlecenia-okularowe', title: 'Zlecenia na okulary', desc: 'Zlecenie zapisuje się w historii klienta.' },
            { href: '/funkcje/sms-przypomnienia-i-opinie', title: 'SMS i opinie', desc: 'Przypomnienia o wizycie i prośby o opinię.' },
            { href: '/poradnik/jak-ograniczyc-nieodbyte-wizyty', title: 'Nieodbyte wizyty', desc: 'Poradnik: jak ograniczyć nieodbyte wizyty.' },
            { href: '/program-dla-optyka', title: 'Program dla optyka', desc: 'Wszystkie funkcje OptykCRM w jednym miejscu.' },
          ]}
        />

        <CtaBox />
      </article>
    </PageShell>
  );
}
