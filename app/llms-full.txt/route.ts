// Pełna treść dla modeli językowych w jednym pliku: opis z public/llms.txt, wszystkie pytania z /pytania
// i lista poradników. Generowane z tych samych danych co strony, przy budowaniu.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { QUESTION_GROUPS } from '@/app/(marketing)/pytania/questions';
import { ARTICLES } from '@/app/(marketing)/poradnik/articles';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export async function GET() {
  const base = await readFile(path.join(process.cwd(), 'public', 'llms.txt'), 'utf-8');
  const qa = QUESTION_GROUPS.map(
    (g) => `### ${g.title}\n\n` + g.items.map((f) => `**${f.q}**\n\n${f.a}`).join('\n\n'),
  ).join('\n\n');
  const guides = ARTICLES.map((a) => `- [${a.title}](${SITE_URL}/poradnik/${a.slug}): ${a.description}`).join('\n');
  const body = `${base.trim()}\n\n## Pytania i odpowiedzi (pełna treść)\n\nŹródło: ${SITE_URL}/pytania\n\n${qa}\n\n## Poradniki\n\n${guides}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
