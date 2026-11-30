import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { AnswerBox, CtaBox, FaqList, RelatedLinks, Section } from '@/components/marketing/blocks';
import { Screenshot } from '@/components/marketing/screenshot';
import { JsonLd } from '@/components/marketing/json-ld';
import { breadcrumbLd, faqLd, type FaqItem } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';

const PATH = '/program-dla-optyka';
const TITLE = 'Program dla salonu optycznego — co powinien mieć';
const DESC =
  'Jaki program dla optyka wybrać? Lista kryteriów: klienci, zlecenia z receptą, magazyn, SMS, wydruk. Zobacz, jak spełnia je OptykCRM.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl(PATH), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

const FAQ: FaqItem[] = [
  {
    q: 'Od czego zacząć wybór programu dla salonu optycznego?',
    a: 'Zapisz, co robisz w salonie każdego dnia: wizyty, zlecenia z receptą, magazyn, przypomnienia. Potem sprawdź, czy program robi to bez dodatkowych narzędzi. Najlepiej wypróbuj program na własnych danych. OptykCRM można testować 5 dni za darmo.',
  },
  {
    q: 'Czy program dla optyka musi obsługiwać receptę?',
    a: 'Tak, jeśli salon wykonuje okulary na zlecenie. OptykCRM zapisuje receptę osobno dla oka prawego i lewego: SPH, CYL, oś, ADD i PD.',
  },
  {
    q: 'Czy OptykCRM działa w przeglądarce?',
    a: 'Tak. Wersja w chmurze działa w przeglądarce, bez instalacji. Nie musisz kupować serwera. Jest też osobna wersja na komputer z Windows.',
  },
  {
    q: 'Czy mogę wypróbować program przed zakupem?',
    a: 'Tak. Konto w chmurze działa 5 dni za darmo. Nie podajesz karty płatniczej. Po okresie próbnym Twoje dane zostają na koncie.',
  },
  {
    q: 'Kto płaci za SMS-y wysyłane z programu?',
    a: 'SMS-y wysyłasz ze swojego konta u dostawcy (SMSAPI.pl lub SMSPlanet), więc ich koszt rozliczasz z tym dostawcą. Klucz dostawcy wpisujesz w ustawieniach OptykCRM.',
  },
  {
    q: 'Czy dane mojego salonu są oddzielone od danych innych salonów?',
    a: 'Tak. Dane każdego salonu są oddzielone od danych innych salonów. Połączenie używa HTTPS, a hasła są zapisywane jako skrót. Serwer stoi w UE (Hetzner, Helsinki).',
  },
];

const CRITERIA: { title: string; text: string; href: string; link: string }[] = [
  {
    title: 'Zlecenia z receptą',
    text: 'Program powinien przechowywać receptę OP/OL, oprawkę, szkła i usługę. OptykCRM liczy sumę, zaliczkę i kwotę do zapłaty automatycznie.',
    href: '/funkcje/zlecenia-okularowe',
    link: 'Zlecenia na okulary',
  },
  {
    title: 'Magazyn oprawek i szkieł',
    text: 'Stan magazynu powinien zmieniać się razem ze zleceniami. W OptykCRM stan zmniejsza się przy zapisie zlecenia i wraca po jego usunięciu. Program zapisuje też historię ruchów.',
    href: '/funkcje/magazyn-optyczny',
    link: 'Magazyn optyczny',
  },
  {
    title: 'SMS-y i opinie w Google',
    text: 'Program powinien przypominać o wizycie i prosić o opinię. OptykCRM wysyła przypomnienia automatycznie. Prośbę o opinię wysyła po wizycie, a po odbiorze okularów jednym kliknięciem.',
    href: '/funkcje/sms-przypomnienia-i-opinie',
    link: 'SMS-y i opinie',
  },
  {
    title: 'Wydruk zlecenia',
    text: 'Salon potrzebuje dokumentu dla siebie i dla klienta. OptykCRM drukuje część dla salonu z receptą i odcinek dla klienta, na A5 albo na kopercie C5.',
    href: '/funkcje/wydruk-zlecenia',
    link: 'Wydruk zlecenia',
  },
  {
    title: 'Karta klienta z historią',
    text: 'Przy każdym kliencie powinna być historia wizyt i zleceń. OptykCRM zapisuje imię, nazwisko, telefon, e-mail i zgodę na SMS.',
    href: '/funkcje/karta-klienta',
    link: 'Karta klienta',
  },
  {
    title: 'Inwentaryzacja',
    text: 'Spis z natury powinien być prosty i dać się wydrukować. OptykCRM ma inwentaryzację z wydrukiem.',
    href: '/funkcje/inwentaryzacja',
    link: 'Inwentaryzacja',
  },
];

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={[breadcrumbLd([{ name: 'Program dla optyka', path: PATH }]), faqLd(FAQ)]} />
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Program dla optyka' }]} />
        <PageHeading eyebrow="Program dla optyka" title="Jaki program dla salonu optycznego wybrać?" />
        <AnswerBox>
          Dobry program dla salonu optycznego prowadzi klientów, wizyty, zlecenia z receptą i magazyn w jednym miejscu. Wysyła też SMS-y
          i drukuje zlecenia. OptykCRM to polski program w przeglądarce, który ma wszystkie te funkcje. Możesz go testować 5 dni za darmo.
        </AnswerBox>

        <Section title="Co powinien mieć program dla optyka">
          <p>Sprawdź te kryteria przed wyborem. OptykCRM spełnia każde z nich.</p>
          <ul>
            <li><strong>Język polski</strong> w całym programie.</li>
            <li><strong>Klienci i wizyty</strong> z historią w jednym miejscu.</li>
            <li><strong>Zlecenia z receptą</strong> osobno dla oka prawego i lewego.</li>
            <li><strong>Magazyn</strong> oprawek, szkieł, soczewek i akcesoriów.</li>
            <li><strong>SMS-y</strong> z przypomnieniem o wizycie i prośbą o opinię.</li>
            <li><strong>Wydruk zlecenia</strong> dla salonu i dla klienta.</li>
            <li><strong>Inwentaryzacja</strong> z wydrukiem.</li>
            <li><strong>Bezpieczne dane</strong>: HTTPS, oddzielone dane salonów, serwer w UE.</li>
            <li><strong>Okres próbny</strong> bez karty płatniczej.</li>
          </ul>
        </Section>

        <div className="mt-12 max-w-4xl">
          <Screenshot name="panel" alt="Panel główny OptykCRM z najbliższymi wizytami i zleceniami" />
        </div>

        <Section title="Funkcje OptykCRM po kolei">
          <p>Każda funkcja ma własną stronę z opisem.</p>
          {CRITERIA.map((c) => (
            <div key={c.href}>
              <h3 className="text-lg font-semibold text-white">{c.title}</h3>
              <p className="mt-1">
                {c.text} Więcej: <Link href={c.href}>{c.link}</Link>.
              </p>
            </div>
          ))}
        </Section>

        <Section title="Chmura czy Windows?">
          <p>
            OptykCRM jest dostępny w dwóch wersjach. Wersja w chmurze działa w przeglądarce, a dane są na serwerze w UE. Wersja na Windows
            to instalator z lokalną bazą danych. Dane zostają na komputerze w salonie, a program działa bez internetu po jednorazowej
            aktywacji.
          </p>
          <p>
            Pełne porównanie znajdziesz na stronie <Link href="/wersja-windows">OptykCRM dla Windows</Link>. Warunki zakupu opisuje
            strona <Link href="/cennik">cennik</Link>.
          </p>
        </Section>

        <FaqList items={FAQ} />

        <RelatedLinks
          items={[
            { href: '/funkcje', title: 'Wszystkie funkcje', desc: 'Przegląd funkcji OptykCRM.' },
            { href: '/wersja-windows', title: 'Wersja Windows', desc: 'Lokalna baza danych i praca bez internetu.' },
            { href: '/cennik', title: 'Cennik i okres próbny', desc: '5 dni za darmo, potem warunki po kontakcie.' },
            { href: '/jak-to-dziala', title: 'Jak to działa', desc: 'Od konta do pierwszego zlecenia.' },
          ]}
        />

        <CtaBox />
      </article>
    </PageShell>
  );
}
