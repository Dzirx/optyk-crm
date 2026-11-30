import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell, Prose } from '@/components/marketing/page-shell';
import { absoluteUrl, getOperator, OG_IMAGES, SITE_NAME } from '@/lib/site';

// Dane operatora pochodzą ze zmiennych środowiskowych serwera, więc strona jest renderowana przy każdym żądaniu.
export const dynamic = 'force-dynamic';

const TITLE = 'Polityka prywatności — OptykCRM';
const DESC =
  'Polityka prywatności OptykCRM: kto jest administratorem danych, jakie dane przetwarzamy, jak długo, komu je przekazujemy i jakie masz prawa.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: '/polityka-prywatnosci' },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl('/polityka-prywatnosci'), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

export default function PolitykaPage() {
  const op = getOperator();
  const nazwa = op.nazwa || 'operator serwisu OptykCRM';

  return (
    <PageShell>
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Polityka prywatności' }]} />
        <PageHeading eyebrow="Informacje prawne" title="Polityka prywatności" lead="Ostatnia aktualizacja: 29 listopada 2026 r." />

        <Prose>
          <p>
            Ta polityka opisuje, jak przetwarzamy dane osobowe w serwisie optykcrm.pl i w panelu app.optykcrm.pl (dalej łącznie: Serwis) i w programie OptykCRM dla salonów
            optycznych. Pojęcia „dane osobowe”, „przetwarzanie” i „zgoda” mają znaczenie z RODO, czyli z rozporządzenia Parlamentu
            Europejskiego i Rady (UE) 2016/679 z 27 kwietnia 2016 r.
          </p>

          <h2>§1 Kto jest administratorem danych</h2>
          <p>
            W Serwisie występują dwie role. Zależą od tego, czyje dane dotyczą.
          </p>
          <ul>
            <li>
              <strong>Dane osoby, która zakłada konto w programie</strong> (właściciel lub pracownik salonu): administratorem jest {nazwa}
              {op.adres ? `, ${op.adres}` : ''}
              {op.nip ? `, NIP ${op.nip}` : ''} (dalej: Administrator).
            </li>
            <li>
              <strong>Dane klientów salonu</strong>, które salon wpisuje do programu: administratorem jest <strong>salon optyczny</strong>, który
              używa programu. Administrator Serwisu przetwarza je tylko jako <strong>podmiot przetwarzający</strong>, na polecenie salonu i w
              celu działania programu (art. 28 RODO). Salon odpowiada za to, że ma podstawę prawną do wpisania tych danych i że informuje swoich
              klientów.
            </li>
          </ul>

          <h2>§2 Jakie dane przetwarzamy</h2>
          <p><strong>Konto w programie:</strong></p>
          <ul>
            <li>imię i nazwisko oraz adres e-mail,</li>
            <li>hasło. Zapisujemy tylko jego skrót, nie samo hasło,</li>
            <li>data założenia konta i data końca dostępu (okres próbny lub opłacony).</li>
          </ul>
          <p><strong>Dane salonu:</strong> nazwa, telefon, nazwa firmy i NIP, jeśli salon je wpisze. Pojawiają się na wydruku zlecenia.</p>
          <p>
            <strong>Dane klientów salonu</strong> (wpisuje je salon): imię, nazwisko, numer telefonu, adres e-mail (opcjonalnie), zgoda na SMS,
            historia wizyt i zleceń oraz treść wysłanych SMS-ów. W zleceniu salon może zapisać parametry recepty okularowej (np. SPH, CYL, oś,
            ADD, PD). Parametry recepty mogą być uznane za dane dotyczące zdrowia, czyli szczególną kategorię danych (art. 9 RODO). Dlatego
            salon powinien wpisywać do programu tylko dane, które są mu potrzebne do realizacji zlecenia.
          </p>
          <p>
            <strong>Dane techniczne:</strong> przy każdym wejściu na Serwis serwer zapisuje adres IP, datę i godzinę, adres otwartej podstrony
            i typ przeglądarki. Używamy ich do bezpieczeństwa i do poprawnego działania Serwisu.
          </p>
          <p>
            Serwis nie ma newslettera, nie używa narzędzi analitycznych ani reklamowych i nie profiluje użytkowników. Nie podejmujemy
            decyzji w sposób zautomatyzowany.
          </p>

          <h2>§3 Po co i na jakiej podstawie</h2>
          <ul>
            <li><strong>Założenie konta i dostęp do programu</strong> — art. 6 ust. 1 lit. b RODO (wykonanie umowy lub działania przed jej zawarciem).</li>
            <li><strong>Bezpieczeństwo Serwisu, ochrona przed nadużyciami, dochodzenie i obrona roszczeń</strong> — art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes).</li>
            <li><strong>Obowiązki wynikające z przepisów</strong>, np. podatkowych i rachunkowych — art. 6 ust. 1 lit. c RODO.</li>
            <li><strong>Odpowiedź na Twoją wiadomość</strong> — art. 6 ust. 1 lit. f RODO albo lit. b, jeśli dotyczy umowy.</li>
          </ul>

          <h2>§4 Jak długo przechowujemy dane</h2>
          <p>
            Dane konta i dane wpisane do programu przechowujemy, dopóki konto istnieje. Gdy konto zostanie zamknięte, usuwamy dane na
            żądanie salonu. Dłużej zachowujemy tylko to, co wymagają przepisy lub co jest potrzebne do obrony roszczeń. Dane techniczne z
            dzienników serwera przechowujemy krótko, tylko dla bezpieczeństwa.
          </p>

          <h2>§5 Komu przekazujemy dane</h2>
          <p>Nie sprzedajemy danych osobowych. Dane trafiają tylko do podmiotów, które obsługują Serwis:</p>
          <ul>
            <li>UW-TEAM.org Jakub Mrugalski (NIP 6821639338, Miłocice, 32-090 Słomniki) — usługa Mikrus (mikr.us), serwer VPS, na którym działa Serwis i baza danych. Serwer znajduje się w centrum danych Hetzner w Helsinkach (Finlandia, Unia Europejska).</li>
            <li>Cloudflare, Inc. — ochrona i przyspieszenie Serwisu. Przez jego sieć przechodzi cały ruch na stronie.</li>
            <li>Dostawca SMS wybrany przez salon (SMSAPI.pl lub SMSPlanet) — dostaje numer telefonu i treść wiadomości, gdy program wysyła SMS. Salon łączy program ze <strong>swoim kontem</strong> u dostawcy i odpowiada za tę umowę.</li>
          </ul>

          <h2>§6 Przekazywanie danych poza Europejski Obszar Gospodarczy</h2>
          <p>
            Cloudflare, Inc. ma siedzibę w USA. Przekazanie danych odbywa się na podstawie mechanizmów z rozdziału V RODO, w szczególności
            programu EU-US Data Privacy Framework lub standardowych klauzul umownych zatwierdzonych przez Komisję Europejską.
          </p>

          <h2>§7 Pliki cookie</h2>
          <p>
            Program zapisuje w przeglądarce tylko pliki niezbędne do logowania i wybór języka. Nie używamy reklam ani analityki. Szczegóły:{' '}
            <Link href="/cookies">pliki cookie</Link>.
          </p>

          <h2>§8 Bezpieczeństwo</h2>
          <ul>
            <li>Połączenie z Serwisem jest szyfrowane (HTTPS).</li>
            <li>Hasła są zapisane w postaci skrótu.</li>
            <li>Dane każdego salonu są oddzielone od danych innych salonów. Salon widzi tylko swoje wpisy.</li>
            <li>Dostęp do panelu wymaga logowania.</li>
          </ul>

          <h2>§9 Twoje prawa</h2>
          <p>W związku z przetwarzaniem danych osobowych masz prawo do:</p>
          <ul>
            <li>dostępu do swoich danych i otrzymania ich kopii,</li>
            <li>sprostowania danych nieprawidłowych lub uzupełnienia niekompletnych,</li>
            <li>usunięcia danych,</li>
            <li>ograniczenia przetwarzania (art. 18 RODO),</li>
            <li>przenoszenia danych (art. 20 RODO),</li>
            <li>sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie (art. 21 RODO),</li>
            <li>cofnięcia zgody w dowolnym momencie, jeśli przetwarzanie opiera się na zgodzie,</li>
            <li>wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).</li>
          </ul>
          <p>
            <strong>Jesteś klientem salonu optycznego?</strong> Swoje prawa wobec danych wpisanych do programu realizujesz w salonie. Salon jest
            administratorem tych danych. My pomagamy salonowi w ich realizacji.
          </p>

          <h2>§10 Kontakt</h2>
          <p>
            W sprawach danych osobowych napisz do nas
            {op.email ? <> na adres <a href={`mailto:${op.email}`}>{op.email}</a></> : <> przez stronę <Link href="/kontakt">Kontakt</Link></>}
            {op.telefon ? <>, zadzwoń: {op.telefon}</> : null}
            {op.adres ? <>, lub wyślij list: {nazwa}, {op.adres}</> : null}.
          </p>

          <h2>§11 Zmiany polityki</h2>
          <p>
            Politykę aktualizujemy, gdy zmienia się sposób działania Serwisu lub przepisy. Aktualna wersja jest zawsze na tej stronie.
            Data ostatniej zmiany jest na górze.
          </p>
        </Prose>
      </div>
    </PageShell>
  );
}
