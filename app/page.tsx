import type { Metadata } from 'next';
import { LandingPage } from '@/components/landing/landing-page';
import { FAQ } from '@/components/landing/content';
import { JsonLd } from '@/components/marketing/json-ld';
import { APP_URL, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, absoluteUrl, OG_IMAGES } from '@/lib/site';

const TITLE = 'OptykCRM — CRM dla salonów optycznych';

export const metadata: Metadata = {
  title: TITLE,
  description:
    'Klienci, wizyty, zlecenia z receptą, magazyn soczewek i oprawek oraz automatyczne SMS-y z przypomnieniami i prośbą o opinię w Google.',
  alternates: { canonical: '/' },
  openGraph: { title: TITLE, description: SITE_DESCRIPTION, url: absoluteUrl('/'), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

// Dane strukturalne (schema.org). Muszą zgadzać się z treścią strony głównej.
const SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${absoluteUrl('/')}#organization`,
    name: SITE_NAME,
    url: absoluteUrl('/'),
    description: SITE_DESCRIPTION,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${absoluteUrl('/')}#website`,
    name: SITE_NAME,
    url: absoluteUrl('/'),
    inLanguage: 'pl-PL',
    publisher: { '@id': `${absoluteUrl('/')}#organization` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: SITE_TAGLINE,
    operatingSystem: 'Web, Windows',
    inLanguage: 'pl-PL',
    url: absoluteUrl('/'),
    description: SITE_DESCRIPTION,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'PLN',
      description: 'Okres próbny 5 dni ze wszystkimi funkcjami, bez karty płatniczej.',
      url: `${APP_URL}/register`,
    },
    publisher: { '@id': `${absoluteUrl('/')}#organization` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
];

export default function Page() {
  return (
    <>
      <JsonLd data={SCHEMA} />
      <LandingPage />
    </>
  );
}
