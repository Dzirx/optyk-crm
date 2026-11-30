import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { SITE_URL } from '@/lib/site';
import { hostKind } from '@/lib/host-routing';

// Domena główna: strony informacyjne otwarte, panel i API zamknięte.
// Subdomena panelu (app.): całkowity zakaz indeksowania.
export default async function robots(): Promise<MetadataRoute.Robots> {
  const h = await headers();
  if (hostKind(h.get('x-forwarded-host') ?? h.get('host')) === 'app') {
    return { rules: { userAgent: '*', disallow: '/' } };
  }
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/dashboard', '/admin', '/customers', '/visits', '/work-orders', '/inventory', '/messages', '/settings', '/login', '/register'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
