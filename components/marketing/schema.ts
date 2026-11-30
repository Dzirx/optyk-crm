// Pomocnicze generatory danych strukturalnych schema.org (JSON-LD) dla stron informacyjnych.
// Treść danych musi zgadzać się z treścią widoczną na stronie.

import { SITE_NAME, absoluteUrl } from '@/lib/site';

type Crumb = { name: string; path: string };

/** Okruszki: strona główna jest dodawana automatycznie jako pierwszy element. */
export function breadcrumbLd(items: Crumb[]) {
  const all = [{ name: SITE_NAME, path: '/' }, ...items];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
  };
}

export type FaqItem = { q: string; a: string };

export function faqLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function articleLd(a: { title: string; description: string; path: string; datePublished: string; dateModified?: string }) {
  const org = { '@type': 'Organization', name: SITE_NAME, url: absoluteUrl('/') };
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    inLanguage: 'pl-PL',
    mainEntityOfPage: absoluteUrl(a.path),
    datePublished: a.datePublished,
    dateModified: a.dateModified ?? a.datePublished,
    author: org,
    publisher: org,
    image: absoluteUrl('/screens/panel.png'),
  };
}
