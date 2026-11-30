import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { IS_DESKTOP } from '@/lib/edition';
import { APP_URL, MARKETING_PATHS } from '@/lib/site';
import { crossHostRedirect, hostKind } from '@/lib/host-routing';

export default async function proxy(req: NextRequest) {
  // Get session using NextAuth
  const session = await auth();
  const { pathname, search } = req.nextUrl;
  const isLoggedIn = !!session;

  // Dwie domeny: optykcrm.pl (strona informacyjna) i app.optykcrm.pl (panel). Wersja Windows i localhost: bez podziału.
  const kind = IS_DESKTOP ? 'other' : hostKind(req.headers.get('x-forwarded-host') ?? req.headers.get('host'));
  const crossHost = crossHostRedirect(kind, pathname, search, isLoggedIn);
  if (crossHost) return NextResponse.redirect(crossHost);

  // Na subdomenie panelu adres przekierowania jest stały (https), niezależnie od tego, jak proxy przekazało żądanie.
  const go = (path: string) => NextResponse.redirect(kind === 'app' ? new URL(path, APP_URL) : new URL(path, req.url));

  // Wersja Windows: bez strony sprzedażowej i bez rejestracji.
  if (IS_DESKTOP && (pathname === '/' || pathname === '/register' || MARKETING_PATHS.includes(pathname))) {
    return NextResponse.redirect(new URL(isLoggedIn ? '/dashboard' : '/login', req.url));
  }

  // Protected routes
  const isProtectedRoute = pathname.startsWith('/dashboard') ||
                          pathname.startsWith('/admin');

  // Admin routes
  const isAdminRoute = pathname.startsWith('/admin');

  // Redirect to login if not authenticated
  if (isProtectedRoute && !isLoggedIn) {
    return go('/login');
  }

  // Redirect to dashboard if logged in and trying to access auth pages
  if (isLoggedIn && (pathname === '/login' || pathname === '/register')) {
    return go('/dashboard');
  }

  // Check admin access
  if (isAdminRoute && session?.user?.role !== 'admin') {
    return go('/dashboard');
  }

  const res = NextResponse.next();
  // Panel nie ma być indeksowany. Nagłówek obejmuje też pliki i strony bez własnych metadanych.
  if (kind === 'app') res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return res;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
