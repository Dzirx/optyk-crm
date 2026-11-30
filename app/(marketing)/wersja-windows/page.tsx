import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { AnswerBox, CtaBox, FaqList, RelatedLinks, Section } from '@/components/marketing/blocks';
import { JsonLd } from '@/components/marketing/json-ld';
import { breadcrumbLd, faqLd, type FaqItem } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';

const PATH = '/wersja-windows';
const TITLE = 'OptykCRM dla Windows — program dla optyka offline';
const DESC =
  'OptykCRM na komputer z Windows: lokalna baza danych, praca bez internetu po aktywacji, licencja bezterminowa na 1 komputer.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl(PATH), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

const FAQ: FaqItem[] = [
  {
    q: 'Czy OptykCRM dla Windows działa bez internetu?',
    a: 'Tak. Internet potrzebny jest tylko do jednorazowej aktywacji. Potem program działa bez internetu.',
  },
  {
    q: 'Gdzie są dane w wersji Windows?',
    a: 'Dane zostają w lokalnej bazie PostgreSQL na komputerze w salonie. Instalator tworzy tę bazę razem z programem.',
  },
  {
    q: 'Na ilu komputerach mogę używać wersji Windows?',
    a: 'Na jednym komputerze na konto. Jeśli potrzebujesz więcej, skontaktuj się z nami. Limit można zmienić.',
  },
  {
    q: 'Jak długo działa licencja?',
    a: 'Licencja jest bezterminowa. Aktywujesz ją raz przez internet.',
  },
  {
    q: 'Czy mogę aktywować wersję Windows w okresie próbnym?',
    a: 'Nie. Aktywacja działa dla kont opłaconych. Wersja Windows nie ma własnej rejestracji ani okresu próbnego. Okres próbny 5 dni dotyczy konta w chmurze.',
  },
  {
    q: 'Czy loguję się tymi samymi danymi co w chmurze?',
    a: 'Tak. Logujesz się tym samym e-mailem i hasłem co na koncie w chmurze.',
  },
];

const TD = 'border border-white/10 px-4 py-3 align-top';

export default function Page() {
  return (
    <PageShell>
      <JsonLd
        data={[
          breadcrumbLd([{ name: 'OptykCRM dla Windows', path: PATH }]),
          faqLd(FAQ),
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'OptykCRM dla Windows',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Windows',
            inLanguage: 'pl-PL',
            url: absoluteUrl(PATH),
          },
        ]}
      />
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'OptykCRM dla Windows' }]} />
        <PageHeading eyebrow="Wersja Windows" title="Czy jest program dla optyka na Windows, który działa bez internetu?" />
        <AnswerBox>
          Tak. OptykCRM dla Windows to instalator z lokalną bazą danych PostgreSQL. Dane zostają na komputerze w salonie. Po
          jednorazowej aktywacji przez internet program działa bez internetu. Licencja jest bezterminowa i dotyczy 1 komputera na konto.
        </AnswerBox>

        <Section title="Jak działa wersja Windows">
          <ul>
            <li><strong>Instalator</strong> instaluje program i lokalną bazę PostgreSQL.</li>
            <li><strong>Dane</strong> zostają na komputerze w salonie.</li>
            <li><strong>Aktywacja</strong> wymaga internetu tylko raz.</li>
            <li><strong>Po aktywacji</strong> program działa bez internetu.</li>
            <li><strong>Logowanie</strong> odbywa się tym samym e-mailem i hasłem co konto w chmurze.</li>
          </ul>
        </Section>

        <Section title="Licencja">
          <ul>
            <li>Licencja jest <strong>bezterminowa</strong>.</li>
            <li>Licencja dotyczy <strong>1 komputera na konto</strong>. Limit można zmienić — skontaktuj się z nami.</li>
            <li>Aktywacja działa dla <strong>kont opłaconych</strong>, nie w okresie próbnym.</li>
            <li>Program na Windows nie ma własnej rejestracji ani okresu próbnego.</li>
          </ul>
        </Section>

        <Section title="Jak zdobyć wersję Windows">
          <p>
            Instalator przekazujemy po zakupie licencji. <Link href="/kontakt">Skontaktuj się z nami</Link>, a ustalimy warunki. Zasady
            opisuje też strona <Link href="/cennik">cennik</Link>.
          </p>
        </Section>

        <Section title="Chmura czy Windows: porównanie">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead>
                <tr className="text-white">
                  <th className={TD} scope="col">Cecha</th>
                  <th className={TD} scope="col">Chmura</th>
                  <th className={TD} scope="col">Windows</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th className={TD} scope="row">Jak działa</th>
                  <td className={TD}>W przeglądarce, pod adresem app.optykcrm.pl</td>
                  <td className={TD}>Instalator na komputer z Windows</td>
                </tr>
                <tr>
                  <th className={TD} scope="row">Gdzie są dane</th>
                  <td className={TD}>Na serwerze w UE (Hetzner, Helsinki)</td>
                  <td className={TD}>W lokalnej bazie PostgreSQL na komputerze w salonie</td>
                </tr>
                <tr>
                  <th className={TD} scope="row">Internet</th>
                  <td className={TD}>Potrzebny do pracy</td>
                  <td className={TD}>Tylko do jednorazowej aktywacji</td>
                </tr>
                <tr>
                  <th className={TD} scope="row">Okres próbny</th>
                  <td className={TD}>5 dni za darmo, bez karty</td>
                  <td className={TD}>Brak. Aktywacja dla kont opłaconych</td>
                </tr>
                <tr>
                  <th className={TD} scope="row">Licencja</th>
                  <td className={TD}>Warunki ustalane indywidualnie</td>
                  <td className={TD}>Bezterminowa, 1 komputer na konto</td>
                </tr>
                <tr>
                  <th className={TD} scope="row">Logowanie</th>
                  <td className={TD}>E-mail i hasło konta</td>
                  <td className={TD}>Ten sam e-mail i hasło co w chmurze</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        <FaqList items={FAQ} />

        <RelatedLinks
          items={[
            { href: '/program-dla-optyka', title: 'Program dla optyka', desc: 'Co powinien mieć dobry program dla salonu.' },
            { href: '/cennik', title: 'Cennik', desc: 'Okres próbny i warunki zakupu.' },
            { href: '/funkcje', title: 'Funkcje', desc: 'Wszystkie funkcje OptykCRM.' },
            { href: '/kontakt', title: 'Kontakt', desc: 'Zapytaj o wersję Windows.' },
          ]}
        />

        <CtaBox
          title="Chcesz wersję na Windows?"
          text="Skontaktuj się z nami. Instalator przekazujemy po zakupie licencji. Możesz też najpierw wypróbować konto w chmurze przez 5 dni."
        />
      </article>
    </PageShell>
  );
}
