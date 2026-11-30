import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { AnswerBox, CtaBox, FaqList, RelatedLinks, Section } from '@/components/marketing/blocks';
import { Screenshot } from '@/components/marketing/screenshot';
import { JsonLd } from '@/components/marketing/json-ld';
import { breadcrumbLd, faqLd, type FaqItem } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';

const PATH = '/funkcje/sms-przypomnienia-i-opinie';
const TITLE = 'SMS dla optyka: przypomnienia o wizycie i opinie';
const DESC =
  'OptykCRM wysyła SMS z przypomnieniem o wizycie i prośbą o opinię w Google. Szablony, wysyłki grupowe, SMSAPI.pl lub SMSPlanet na koncie salonu.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl(PATH), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

const FAQ: FaqItem[] = [
  {
    q: 'Jak działa przypomnienie o wizycie?',
    a: 'Program sam wysyła SMS do klienta przed wizytą. Co 5 minut sprawdza, czy jest SMS do wysłania.',
  },
  {
    q: 'Czy program prosi o opinię w Google?',
    a: 'Tak. Po wizycie program wysyła prośbę o opinię automatycznie. Po odbiorze okularów wysyłasz taką prośbę jednym kliknięciem.',
  },
  {
    q: 'Jakich operatorów SMS obsługuje program?',
    a: 'SMSAPI.pl i SMSPlanet. SMS-y wysyłasz z konta salonu u operatora. Klucz dostępu wpisujesz w ustawieniach.',
  },
  {
    q: 'Czy mogę wysłać SMS do wielu klientów naraz?',
    a: 'Tak. Wybierasz klientów z listy i wysyłasz jedną wiadomość grupową. Możesz użyć szablonu.',
  },
  {
    q: 'Co się dzieje, gdy SMS się nie wyśle?',
    a: 'Program pokazuje status wysłany albo błąd. Przy błędzie możesz ponowić wysyłkę.',
  },
  {
    q: 'Czy klient musi wyrazić zgodę na SMS?',
    a: 'W karcie klienta jest pole zgody na SMS. Zgodę zapisujesz razem z danymi klienta.',
  },
];

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={[breadcrumbLd([{ name: 'Funkcje', path: '/funkcje' }, { name: 'SMS i opinie', path: PATH }]), faqLd(FAQ)]} />
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Funkcje', href: '/funkcje' }, { label: 'SMS i opinie' }]} />
        <PageHeading eyebrow="Funkcje" title="Jak wysyłać SMS-y z przypomnieniem o wizycie w salonie optycznym?" />
        <AnswerBox>
          OptykCRM wysyła automatycznie SMS z przypomnieniem o wizycie. Po wizycie wysyła też prośbę o opinię w Google. SMS-y idą z
          konta salonu u operatora SMSAPI.pl lub SMSPlanet.
        </AnswerBox>

        <Section title="Przypomnienia o wizycie">
          <p>
            Dodajesz wizytę w kalendarzu. Program sam wysyła klientowi SMS przed terminem. Co 5 minut sprawdza, czy jest wiadomość do
            wysłania.
          </p>
        </Section>

        <div className="mt-12 max-w-4xl">
          <Screenshot name="wizyty" alt="Lista wizyt z przypomnieniami SMS w OptykCRM" />
        </div>

        <Section title="Prośba o opinię w Google">
          <ul>
            <li><strong>Po wizycie</strong> program wysyła prośbę automatycznie.</li>
            <li><strong>Po odbiorze okularów</strong> wysyłasz prośbę jednym kliknięciem.</li>
          </ul>
          <p>
            Poradnik:{' '}
            <Link href="/poradnik/jak-zbierac-opinie-google-salon-optyczny">jak zbierać opinie w Google</Link>.
          </p>
        </Section>

        <Section title="Szablony i wysyłki grupowe">
          <p>
            Szablony SMS mają pola, które program uzupełnia danymi klienta. Wiadomość grupową wysyłasz do wybranych klientów z listy.
          </p>
        </Section>

        <div className="mt-12 max-w-4xl">
          <Screenshot name="sms" alt="Wiadomość grupowa SMS do wybranych klientów w OptykCRM" />
        </div>

        <Section title="Operator SMS i status wysyłki">
          <p>
            Obsługujemy SMSAPI.pl i SMSPlanet. Zakładasz konto u operatora i wpisujesz klucz w ustawieniach salonu. SMS-y są na koncie
            salonu. Program pokazuje status każdej wiadomości: wysłany albo błąd. Przy błędzie ponawiasz wysyłkę.
          </p>
        </Section>

        <FaqList items={FAQ} />

        <RelatedLinks
          items={[
            { href: '/funkcje/karta-klienta', title: 'Karta klienta', desc: 'Telefon i zgoda na SMS w jednym miejscu.' },
            { href: '/poradnik/jak-ograniczyc-nieodbyte-wizyty', title: 'Nieodbyte wizyty', desc: 'Poradnik: jak ograniczyć nieodbyte wizyty.' },
            { href: '/poradnik/jak-zbierac-opinie-google-salon-optyczny', title: 'Opinie w Google', desc: 'Poradnik: jak prosić klientów o opinię.' },
            { href: '/program-dla-optyka', title: 'Program dla optyka', desc: 'Wszystkie funkcje OptykCRM w jednym miejscu.' },
          ]}
        />

        <CtaBox />
      </article>
    </PageShell>
  );
}
