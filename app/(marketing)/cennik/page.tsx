import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { AnswerBox, CtaBox, FaqList, RelatedLinks, Section } from '@/components/marketing/blocks';
import { JsonLd } from '@/components/marketing/json-ld';
import { breadcrumbLd, faqLd, type FaqItem } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';

const PATH = '/cennik';
const TITLE = 'Cennik OptykCRM — 5 dni za darmo, bez karty';
const DESC =
  'OptykCRM: 5 dni za darmo bez karty płatniczej. Potem warunki ustalamy indywidualnie. Wersja Windows to licencja bezterminowa.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl(PATH), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

const FAQ: FaqItem[] = [
  {
    q: 'Czy mogę wypróbować OptykCRM za darmo?',
    a: 'Tak. Konto w chmurze działa 5 dni za darmo, ze wszystkimi funkcjami. Nie podajesz karty płatniczej.',
  },
  {
    q: 'Co się stanie z danymi po okresie próbnym?',
    a: 'Dane zostają na koncie. Po kontakcie z nami ustalamy warunki dalszego korzystania z programu.',
  },
  {
    q: 'Ile kosztuje OptykCRM?',
    a: 'Warunki ustalamy indywidualnie, po kontakcie. Napisz do nas, a odpowiemy, jak wygląda współpraca w Twoim salonie.',
  },
  {
    q: 'Jak działa licencja na wersję Windows?',
    a: 'Licencja jest bezterminowa i dotyczy 1 komputera na konto. Warunki również ustalamy indywidualnie. Limit komputerów można zmienić.',
  },
  {
    q: 'Czy SMS-y są w cenie programu?',
    a: 'SMS-y wysyłasz ze swojego konta u dostawcy (SMSAPI.pl lub SMSPlanet), więc ich koszt rozliczasz z nim. Klucz dostawcy wpisujesz w ustawieniach programu.',
  },
];

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={[breadcrumbLd([{ name: 'Cennik', path: PATH }]), faqLd(FAQ)]} />
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Cennik' }]} />
        <PageHeading eyebrow="Cennik" title="Ile kosztuje program dla salonu optycznego OptykCRM?" />
        <AnswerBox>
          OptykCRM możesz wypróbować 5 dni za darmo, bez karty płatniczej. Potem warunki ustalamy indywidualnie, po kontakcie z nami.
          Dane zostają na koncie po okresie próbnym. Wersja Windows to licencja bezterminowa na 1 komputer.
        </AnswerBox>

        <Section title="Okres próbny">
          <ul>
            <li>Konto w chmurze działa <strong>5 dni za darmo</strong>.</li>
            <li>Dostępne są wszystkie funkcje programu.</li>
            <li>Nie podajesz <strong>karty płatniczej</strong>.</li>
            <li>Po okresie próbnym <strong>dane zostają</strong> na koncie.</li>
          </ul>
        </Section>

        <Section title="Co dalej po okresie próbnym">
          <p>
            Warunki ustalamy indywidualnie. <Link href="/kontakt">Skontaktuj się z nami</Link>. Opowiesz, jak działa Twój salon, a my
            ustalimy zasady współpracy.
          </p>
        </Section>

        <Section title="Wersja Windows">
          <p>
            Wersja Windows to licencja <strong>bezterminowa</strong> na <strong>1 komputer</strong> na konto. Warunki również ustalamy
            indywidualnie. Więcej: <Link href="/wersja-windows">OptykCRM dla Windows</Link>.
          </p>
        </Section>

        <Section title="SMS-y">
          <p>
            OptykCRM wysyła SMS-y przez konto Twojego salonu u dostawcy: SMSAPI.pl lub SMSPlanet. SMS-y wysyłasz ze swojego konta u
            dostawcy, więc ich koszt rozliczasz z nim. Więcej: <Link href="/funkcje/sms-przypomnienia-i-opinie">SMS-y i opinie</Link>.
          </p>
        </Section>

        <FaqList items={FAQ} />

        <RelatedLinks
          items={[
            { href: '/program-dla-optyka', title: 'Program dla optyka', desc: 'Co oferuje OptykCRM.' },
            { href: '/wersja-windows', title: 'Wersja Windows', desc: 'Licencja bezterminowa i praca bez internetu.' },
            { href: '/kontakt', title: 'Kontakt', desc: 'Zapytaj o warunki.' },
            { href: '/pytania', title: 'Najczęstsze pytania', desc: 'Odpowiedzi o programie OptykCRM.' },
          ]}
        />

        <CtaBox />
      </article>
    </PageShell>
  );
}
