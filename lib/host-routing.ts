// Rozdział ruchu między domenami: optykcrm.pl (strona informacyjna) i app.optykcrm.pl (panel).
// Funkcje są czyste (bez Next.js), żeby dało się je przetestować. Używa ich proxy.ts.
// Inne domeny (localhost, adres IP, wersja Windows) nie są rozdzielane.

import { APP_HOST, APP_URL, MARKETING_PATHS, PANEL_PATHS, SITE_HOST, SITE_URL } from './site';

export type HostKind = 'site' | 'app' | 'other';

/** Rozpoznaje domenę z nagłówka Host (bez portu, wielkość liter bez znaczenia). */
export function hostKind(hostHeader: string | null | undefined): HostKind {
  const host = (hostHeader ?? '').split(',')[0].trim().split(':')[0].toLowerCase();
  if (host === APP_HOST) return 'app';
  if (host === SITE_HOST || host === `www.${SITE_HOST}`) return 'site';
  return 'other';
}

function matches(pathname: string, paths: string[]): boolean {
  return paths.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/**
 * Pełny adres, na który trzeba przekierować żądanie, albo null, gdy zostaje tam, gdzie jest.
 * - domena główna: panel i logowanie → subdomena panelu,
 * - subdomena panelu: strona informacyjna → domena główna, a „/” → panel lub logowanie.
 */
export function crossHostRedirect(kind: HostKind, pathname: string, search: string, isLoggedIn: boolean): string | null {
  if (kind === 'site' && matches(pathname, PANEL_PATHS)) {
    return `${APP_URL}${pathname}${search}`;
  }
  if (kind === 'app') {
    if (pathname === '/') return `${APP_URL}${isLoggedIn ? '/dashboard' : '/login'}`;
    if (matches(pathname, MARKETING_PATHS)) return `${SITE_URL}${pathname}${search}`;
  }
  return null;
}
