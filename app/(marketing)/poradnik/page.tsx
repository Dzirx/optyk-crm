import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { CtaBox } from '@/components/marketing/blocks';
import { JsonLd } from '@/components/marketing/json-ld';
import { breadcrumbLd } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';
import { ARTICLES } from './articles';

const PATH = '/poradnik';
const TITLE = 'Poradnik dla salonu optycznego';
const DESC = 'Praktyczne poradniki dla salonu optycznego: wizyty, opinie w Google, zlecenia na okulary i inwentaryzacja.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl(PATH), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={[breadcrumbLd([{ name: 'Poradnik', path: PATH }])]} />
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Poradnik' }]} />
        <PageHeading
          eyebrow="Poradnik"
          title="Poradnik dla salonu optycznego"
          lead="Krótkie, praktyczne artykuły o codziennej pracy salonu. Każdy pokazuje proste kroki, które możesz wdrożyć od razu."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {ARTICLES.map((a) => (
            <li key={a.slug}>
              <Link
                href={`${PATH}/${a.slug}`}
                className="block h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/25"
              >
                <span className="text-lg font-semibold text-white">{a.title}</span>
                <span className="mt-3 block leading-relaxed text-white/60">{a.lead}</span>
                <span className="mt-4 block text-sm font-medium text-white/80">Czytaj poradnik →</span>
              </Link>
            </li>
          ))}
        </ul>

        <CtaBox />
      </div>
    </PageShell>
  );
}
