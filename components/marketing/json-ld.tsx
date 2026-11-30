// Dane strukturalne schema.org (JSON-LD). Treść musi zgadzać się z tym, co widać na stronie.

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  // Znak „<” zamieniony na <, żeby tekst z danych nie zamknął znacznika <script>.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
