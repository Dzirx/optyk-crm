import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { AnswerBox, CtaBox, FaqList, RelatedLinks, Section } from '@/components/marketing/blocks';
import { Screenshot } from '@/components/marketing/screenshot';
import { JsonLd } from '@/components/marketing/json-ld';
import { articleLd, breadcrumbLd, faqLd, type FaqItem } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';
import { getArticle } from '../articles';

const SLUG = 'jak-zbierac-opinie-google-salon-optyczny';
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
    q: 'Kiedy najlepiej prosić o opinię?',
    a: 'Gdy klient jest zadowolony. W salonie optycznym dobry moment to odbiór okularów albo krótko po wizycie. Klient pamięta wtedy całą obsługę.',
  },
  {
    q: 'Czy wolno płacić za opinie albo dawać rabat za pozytywną opinię?',
    a: 'Nie rób tego. Prosisz o szczerą opinię, a nie o dobrą ocenę. Zasady platform i prawo mogą ograniczać takie praktyki. Skonsultuj się ze specjalistą.',
  },
  {
    q: 'Jak odpowiadać na negatywną opinię?',
    a: 'Odpowiedz spokojnie i uprzejmie. Podziękuj za uwagę, krótko wyjaśnij sytuację i zaproponuj kontakt. Nie wdawaj się w kłótnię.',
  },
  {
    q: 'Czy OptykCRM wysyła prośby o opinię sam?',
    a: 'Tak. Po wizycie program wysyła prośbę o opinię w Google automatycznie. Po odbiorze okularów wysyłasz ją jednym kliknięciem.',
  },
];

export default function Page() {
  return (
    <PageShell>
      <JsonLd
        data={[
          breadcrumbLd([{ name: 'Poradnik', path: '/poradnik' }, { name: 'Opinie w Google', path: PATH }]),
          articleLd({ title: TITLE, description: DESC, path: PATH, datePublished }),
          faqLd(FAQ),
        ]}
      />
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Poradnik', href: '/poradnik' }, { label: 'Opinie w Google' }]} />
        <PageHeading eyebrow="Poradnik" title={TITLE} />
        <p className="mt-4 text-sm text-white/45">
          <time dateTime={datePublished}>Opublikowano: 30 listopada 2026 r.</time>
        </p>
        <AnswerBox>
          Poproś o opinię od razu po wizycie albo po odbiorze okularów, gdy klient jest zadowolony. Wyślij krótką wiadomość z bezpośrednim
          linkiem do opinii. W OptykCRM prośba o opinię w Google wychodzi z programu jako SMS.
        </AnswerBox>

        <Section title="Dlaczego opinie są ważne">
          <p>
            Ludzie szukają salonu optycznego w mapach i w wyszukiwarce. Często czytają opinie przed pierwszą wizytą. Szczere opinie
            pomagają im wybrać. Pokazują też, co w salonie działa dobrze.
          </p>
        </Section>

        <Section title="Krok po kroku: jak zbierać opinie">
          <ol>
            <li><strong>Sprawdź wizytówkę salonu w Google.</strong> Upewnij się, że adres, godziny i telefon są aktualne.</li>
            <li><strong>Przygotuj bezpośredni link.</strong> Klient ma kliknąć i od razu napisać opinię. Nie szukaj salonu w mapach.</li>
            <li><strong>Wybierz właściwy moment.</strong> Poproś po badaniu wzroku albo po odbiorze okularów.</li>
            <li><strong>Pisz krótko i uprzejmie.</strong> Podziękuj za wizytę i poproś o szczerą opinię.</li>
            <li><strong>Pytaj tylko zgodnych klientów.</strong> Wysyłaj SMS wyłącznie osobom, które zgodziły się na wiadomości.</li>
            <li><strong>Odpowiadaj na opinie.</strong> Podziękuj za dobre i spokojnie odnieś się do krytyki.</li>
          </ol>
        </Section>

        <Section title="Czego nie robić">
          <ul>
            <li>Nie kupuj opinii i nie kupuj ocen.</li>
            <li>Nie pisz opinii samodzielnie ani nie proś o to znajomych.</li>
            <li>Nie obiecuj nagrody za dobrą ocenę.</li>
            <li>Nie wysyłaj wiadomości do klientów bez zgody.</li>
          </ul>
          <p>W sprawach zgód i zasad platform skonsultuj się ze specjalistą.</p>
        </Section>

        <div className="mt-12 max-w-4xl">
          <Screenshot name="sms" alt="Szablony i wysyłka SMS w OptykCRM" />
        </div>

        <Section title="Jak pomaga OptykCRM">
          <p>
            OptykCRM wysyła prośbę o opinię w Google automatycznie po wizycie. Po odbiorze okularów wysyłasz ją jednym kliknięciem.
            Wiadomości idą z Twojego konta w SMSAPI.pl lub SMSPlanet.
          </p>
          <ul>
            <li>Szablony SMS mają pola, więc wiadomość zwraca się do klienta po imieniu.</li>
            <li>Możesz wysłać wiadomość do wybranych klientów naraz.</li>
            <li>Program pokazuje status: wysłany albo błąd, i ponawia wysyłkę przy błędzie.</li>
          </ul>
          <p>
            Więcej: <Link href="/funkcje/sms-przypomnienia-i-opinie">SMS-y i opinie</Link> oraz{' '}
            <Link href="/funkcje/zlecenia-okularowe">zlecenia na okulary</Link>.
          </p>
        </Section>

        <FaqList items={FAQ} />

        <RelatedLinks
          items={[
            { href: '/funkcje/sms-przypomnienia-i-opinie', title: 'SMS-y i opinie', desc: 'Przypomnienia o wizytach i prośby o opinię w Google.' },
            { href: '/funkcje/zlecenia-okularowe', title: 'Zlecenia na okulary', desc: 'Od przyjęcia do odbioru okularów.' },
            { href: '/poradnik/jak-ograniczyc-nieodbyte-wizyty', title: 'Nieodbyte wizyty', desc: 'Poradnik: jak sprawić, by klienci przychodzili.' },
            { href: '/program-dla-optyka', title: 'Program dla optyka', desc: 'Wszystkie funkcje OptykCRM w jednym miejscu.' },
          ]}
        />

        <CtaBox />
      </article>
    </PageShell>
  );
}
