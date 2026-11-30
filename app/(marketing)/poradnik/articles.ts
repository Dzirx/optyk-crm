// Dane poradników: używane przez stronę listy i przez same artykuły (tytuł, opis, data).

export type Article = {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  lead: string;
};

export const ARTICLES: Article[] = [
  {
    slug: 'jak-ograniczyc-nieodbyte-wizyty',
    title: 'Jak ograniczyć nieodbyte wizyty w salonie optycznym?',
    description:
      'Praktyczne sposoby, by klienci przychodzili na badanie wzroku i odbiór okularów: przypomnienie SMS, jasne zasady i prosty kalendarz wizyt.',
    datePublished: '2026-11-30',
    lead: 'Klient nie przychodzi, a termin przepada. Poznaj proste kroki, które pomagają o tym nie zapominać.',
  },
  {
    slug: 'jak-zbierac-opinie-google-salon-optyczny',
    title: 'Jak zbierać opinie w Google w salonie optycznym?',
    description:
      'Jak prosić klientów o opinię w Google: kiedy wysłać prośbę, jak ją napisać i jak odpowiadać na opinie. Poradnik dla salonu optycznego.',
    datePublished: '2026-11-30',
    lead: 'Opinie w Google pomagają nowym klientom wybrać salon. Sprawdź, kiedy i jak o nie prosić.',
  },
  {
    slug: 'zlecenia-na-okulary-bez-papieru',
    title: 'Jak prowadzić zlecenia na okulary bez papieru?',
    description:
      'Jak przejść z zeszytu na zlecenia w programie: jakie dane zapisać, jak pilnować statusów i zaliczek oraz kiedy wydrukować zlecenie.',
    datePublished: '2026-11-30',
    lead: 'Zeszyt łatwo zgubić, a recepty trudno w nim znaleźć. Zobacz, jak przenieść zlecenia do programu.',
  },
  {
    slug: 'inwentaryzacja-w-salonie-optycznym',
    title: 'Jak zrobić inwentaryzację w salonie optycznym?',
    description:
      'Jak przygotować i przeprowadzić spis z natury w salonie optycznym: kolejność pracy, liczenie oprawek i szkieł oraz wyjaśnianie różnic.',
    datePublished: '2026-11-30',
    lead: 'Spis z natury to praca na kilka godzin. Dobre przygotowanie skraca ją i zmniejsza liczbę błędów.',
  },
];

export function getArticle(slug: string): Article {
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) throw new Error(`Brak poradnika: ${slug}`);
  return a;
}
