import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell, Prose } from '@/components/marketing/page-shell';
import { absoluteUrl, OG_IMAGES, SITE_NAME } from '@/lib/site';

const TITLE = 'Pliki cookie — OptykCRM';
const DESC = 'Jakie dane OptykCRM zapisuje w przeglądarce: tylko niezbędne pliki do logowania i wybór języka. Bez reklam, analityki i śledzenia.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: '/cookies' },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl('/cookies'), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

export default function CookiesPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Pliki cookie' }]} />
        <PageHeading eyebrow="Informacje prawne" title="Pliki cookie" lead="Ostatnia aktualizacja: 29 listopada 2026 r." />

        <Prose>
          <p>
            OptykCRM nie używa plików cookie do reklam, śledzenia ani analityki. Nie wczytujemy skryptów firm trzecich. Dlatego nie pokazujemy
            baneru z prośbą o zgodę: zapisujemy w przeglądarce tylko to, co jest niezbędne do działania programu.
          </p>

          <h2>Pliki cookie niezbędne do logowania</h2>
          <p>
            Gdy logujesz się do panelu na <strong>app.optykcrm.pl</strong>, program zapisuje w przeglądarce pliki cookie biblioteki Auth.js.
            Bez nich nie możesz się zalogować. Strona informacyjna <strong>optykcrm.pl</strong> nie zapisuje plików logowania.
            Użytkownik, który tylko ją ogląda, nie dostaje od nas pliku sesji.
          </p>
          <ul>
            <li><strong>authjs.session-token</strong> — sesja zalogowanego użytkownika. Wygasa po wylogowaniu lub po upływie ważności sesji. Przeglądarka nie udostępnia go skryptom (HttpOnly).</li>
            <li><strong>authjs.csrf-token</strong> — ochrona formularza logowania przed podrobieniem żądania.</li>
            <li><strong>authjs.callback-url</strong> — adres, na który wracasz po zalogowaniu.</li>
          </ul>
          <p>Na stronie z szyfrowanym połączeniem nazwy tych plików zaczynają się od <strong>__Secure-</strong> lub <strong>__Host-</strong>.</p>

          <h2>Pamięć lokalna przeglądarki</h2>
          <p>
            Program zapisuje w pamięci lokalnej przeglądarki (<strong>localStorage</strong>) jedną informację: wybrany język panelu (klucz{' '}
            <strong>language</strong>). Zostaje ona na Twoim urządzeniu. Nie trafia na serwer i nie służy do śledzenia.
          </p>

          <h2>Czego nie robimy</h2>
          <ul>
            <li>Nie używamy Google Analytics ani podobnych narzędzi.</li>
            <li>Nie używamy plików cookie reklamowych ani pikseli śledzących.</li>
            <li>Nie wczytujemy map, filmów ani czcionek z serwerów firm trzecich. Czcionki są częścią programu.</li>
          </ul>

          <h2>Jak usunąć pliki cookie</h2>
          <p>
            Możesz je usunąć lub zablokować w ustawieniach przeglądarki. Po zablokowaniu plików logowania nie zalogujesz się do panelu.
            Strona informacyjna działa bez nich.
          </p>

          <h2>Zmiany</h2>
          <p>
            Jeśli program zacznie używać innych plików cookie, zaktualizujemy tę stronę i dodamy prośbę o zgodę tam, gdzie prawo jej wymaga.
            Więcej o danych osobowych: <Link href="/polityka-prywatnosci">polityka prywatności</Link>.
          </p>
        </Prose>
      </div>
    </PageShell>
  );
}
