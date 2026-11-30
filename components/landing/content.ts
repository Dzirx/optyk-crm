// Treści współdzielone przez stronę główną, podstrony i dane strukturalne (FAQPage).

export const STEPS = [
  { title: 'Klient i wizyta', desc: 'Dodajesz klienta i umawiasz wizytę. Przypomnienie SMS ustawiasz jednym polem.' },
  { title: 'Zlecenie', desc: 'Recepta, oprawka i szkła. Towar z magazynu, suma i zaliczka liczone automatycznie.' },
  { title: 'Wydruk i odbiór', desc: 'Drukujesz zlecenie dla klienta. Zmieniasz status, gdy okulary są gotowe.' },
  { title: 'Opinia w Google', desc: 'Klient dostaje SMS z linkiem do opinii. Twoja ocena rośnie bez dodatkowej pracy.' },
];

export const FAQ = [
  {
    q: 'Czy muszę coś instalować?',
    a: 'Nie. Wersja w chmurze działa w przeglądarce. Jest też wersja na Windows z lokalną bazą danych: po jednorazowej aktywacji działa bez internetu, a licencja jest bezterminowa.',
  },
  {
    q: 'Jakich dostawców SMS mogę użyć?',
    a: 'SMSAPI.pl i SMSPlanet. Potrzebujesz własnego konta u wybranego dostawcy — klucz wpisujesz w ustawieniach salonu.',
  },
  {
    q: 'Czy SMS-y wysyłają się same?',
    a: 'Tak. Przypomnienia o wizytach i prośby o opinię po wizycie wysyłają się automatycznie o ustalonej porze. Prośbę o opinię po odbiorze okularów wysyłasz jednym kliknięciem.',
  },
  {
    q: 'Czy system pilnuje stanu magazynu?',
    a: 'Tak. Gdy wybierasz soczewki lub oprawkę z magazynu w zleceniu, stan zmniejsza się przy zapisie, a po usunięciu zlecenia wraca. Gdy szkła albo oprawki nie ma na stanie, oznaczasz ten element jako „do zamówienia” — lista zleceń pokazuje, na co czekasz.',
  },
  {
    q: 'Ile kosztuje i jak zacząć?',
    a: 'Zakładasz konto i przez 5 dni korzystasz za darmo ze wszystkich funkcji. Po tym czasie skontaktuj się z nami — ustalimy warunki i przedłużymy dostęp. Twoje dane zostają zapisane.',
  },
  {
    q: 'Czy mogę wydrukować zlecenie dla klienta?',
    a: 'Tak. Wydruk ma część dla salonu i część dla klienta: receptę, ceny, zaliczkę i kwotę do zapłaty.',
  },
];
