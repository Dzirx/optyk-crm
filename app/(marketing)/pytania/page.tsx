import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, PageHeading, PageShell } from '@/components/marketing/page-shell';
import { AnswerBox, CtaBox, FaqList, RelatedLinks } from '@/components/marketing/blocks';
import { JsonLd } from '@/components/marketing/json-ld';
import { breadcrumbLd, faqLd } from '@/components/marketing/schema';
import { OG_IMAGES, SITE_NAME, absoluteUrl } from '@/lib/site';
import { QUESTION_GROUPS } from './questions';

const PATH = '/pytania';
const TITLE = 'Pytania o program dla optyka — OptykCRM';
const DESC =
  'Odpowiedzi na pytania o program dla salonu optycznego: zlecenia z receptą, magazyn, SMS, opinie Google, wersja Windows i dane.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: absoluteUrl(PATH), type: 'website', siteName: SITE_NAME, locale: 'pl_PL', images: OG_IMAGES },
};

const ALL_ITEMS = QUESTION_GROUPS.flatMap((g) => g.items);

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={[breadcrumbLd([{ name: 'Pytania', path: PATH }]), faqLd(ALL_ITEMS)]} />
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Pytania' }]} />
        <PageHeading eyebrow="Pytania i odpowiedzi" title="Najczęstsze pytania o program dla salonu optycznego" />
        <AnswerBox>
          OptykCRM to polski program w przeglądarce dla salonów optycznych. Prowadzi klientów, wizyty, zlecenia z receptą i magazyn, a
          także wysyła SMS-y. Poniżej znajdziesz krótkie odpowiedzi na pytania w pięciu grupach. Więcej o funkcjach:{' '}
          <Link href="/program-dla-optyka" className="underline decoration-white/30 underline-offset-4 hover:decoration-white">program dla optyka</Link>.
        </AnswerBox>

        {QUESTION_GROUPS.map((g) => (
          <FaqList key={g.title} title={g.title} items={g.items} />
        ))}

        <RelatedLinks
          items={[
            { href: '/program-dla-optyka', title: 'Program dla optyka', desc: 'Co powinien mieć dobry program dla salonu.' },
            { href: '/funkcje', title: 'Funkcje', desc: 'Wszystkie funkcje OptykCRM.' },
            { href: '/cennik', title: 'Cennik', desc: '5 dni za darmo, potem warunki po kontakcie.' },
            { href: '/poradnik', title: 'Poradnik', desc: 'Praktyczne porady dla salonu optycznego.' },
          ]}
        />

        <CtaBox />
      </article>
    </PageShell>
  );
}
