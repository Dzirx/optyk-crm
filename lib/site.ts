// Dane serwisu dla SEO i stron informacyjnych (adres, nazwa, operator).
// Dane operatora (firma) pochodzą ze zmiennych środowiskowych i są potrzebne tylko na stronach
// renderowanych przy każdym żądaniu (kontakt, polityka prywatności, dane strukturalne).

export const SITE_HOST = 'optykcrm.pl';
export const APP_HOST = 'app.optykcrm.pl';
export const SITE_URL = `https://${SITE_HOST}`;
/** Panel i logowanie działają na osobnej subdomenie. */
export const APP_URL = `https://${APP_HOST}`;
export const SITE_NAME = 'OptykCRM';
export const SITE_TAGLINE = 'CRM dla salonów optycznych';
export const SITE_DESCRIPTION =
  'Klienci, wizyty, zlecenia z receptą, magazyn soczewek i oprawek oraz automatyczne SMS-y z przypomnieniami i prośbą o opinię w Google. Wypróbuj 5 dni za darmo.';

/** Dane operatora serwisu. Puste pola nie są pokazywane na stronach. */
export function getOperator() {
  return {
    nazwa: process.env.FIRMA_NAZWA?.trim() || '',
    adres: process.env.FIRMA_ADRES?.trim() || '',
    nip: process.env.FIRMA_NIP?.trim() || '',
    email: process.env.CONTACT_EMAIL?.trim() || '',
    telefon: process.env.CONTACT_PHONE?.trim() || '',
  };
}

/** Pełny adres URL podstrony (do canonical, sitemapy i danych strukturalnych). */
export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${path === '/' ? '' : path}`;
}

/** Strony publiczne: sitemap, nawigacja, wersja Windows je pomija. */
export const PUBLIC_PAGES = [
  { path: '/', priority: 1, changeFrequency: 'monthly' as const },
  { path: '/funkcje', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/jak-to-dziala', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/kontakt', priority: 0.6, changeFrequency: 'yearly' as const },
  { path: '/program-dla-optyka', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/funkcje/zlecenia-okularowe', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/funkcje/magazyn-optyczny', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/funkcje/sms-przypomnienia-i-opinie', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/funkcje/wydruk-zlecenia', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/funkcje/karta-klienta', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/funkcje/inwentaryzacja', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/wersja-windows', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/cennik', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/pytania', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/poradnik', priority: 0.6, changeFrequency: 'weekly' as const },
  { path: '/poradnik/jak-ograniczyc-nieodbyte-wizyty', priority: 0.6, changeFrequency: 'yearly' as const },
  { path: '/poradnik/jak-zbierac-opinie-google-salon-optyczny', priority: 0.6, changeFrequency: 'yearly' as const },
  { path: '/poradnik/zlecenia-na-okulary-bez-papieru', priority: 0.6, changeFrequency: 'yearly' as const },
  { path: '/poradnik/inwentaryzacja-w-salonie-optycznym', priority: 0.6, changeFrequency: 'yearly' as const },
  { path: '/polityka-prywatnosci', priority: 0.3, changeFrequency: 'yearly' as const },
  { path: '/cookies', priority: 0.3, changeFrequency: 'yearly' as const },
];

/** Ścieżki strony informacyjnej poza stroną główną. Na subdomenie panelu i w wersji Windows są przekierowywane. */
export const MARKETING_PATHS = PUBLIC_PAGES.map((p) => p.path).filter((p) => p !== '/');

/** Ścieżki panelu i logowania. Na domenie głównej są przekierowywane na subdomenę panelu. */
export const PANEL_PATHS = ['/login', '/register', '/dashboard', '/admin', '/customers', '/visits', '/work-orders', '/inventory', '/messages', '/settings'];

/** Link do panelu (logowanie, rejestracja). W trybie deweloperskim zostaje na tej samej domenie. */
export function appHref(path: string): string {
  return process.env.NODE_ENV === 'development' ? path : `${APP_URL}${path}`;
}

/** Link do strony informacyjnej z poziomu panelu (np. polityka prywatności). */
export function siteHref(path: string): string {
  return process.env.NODE_ENV === 'development' ? path : `${SITE_URL}${path === '/' ? '' : path}`;
}

/** Obrazek do udostępniania w mediach społecznościowych (zrzut panelu z fikcyjnymi danymi). */
export const OG_IMAGES = [{ url: '/screens/panel.png', width: 1440, height: 900, alt: 'Panel programu OptykCRM' }];
