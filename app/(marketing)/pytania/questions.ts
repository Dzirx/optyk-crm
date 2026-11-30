import type { FaqItem } from '@/components/marketing/schema';

export const QUESTION_GROUPS: { title: string; items: FaqItem[] }[] = [
  {
    title: 'Ogólne',
    items: [
      {
        q: 'Jaki program do salonu optycznego wybrać?',
        a: 'Wybierz program, który prowadzi klientów, wizyty, zlecenia z receptą, magazyn i SMS-y w jednym miejscu. OptykCRM to polski program CRM dla salonów optycznych, który ma wszystkie te funkcje. Możesz go testować 5 dni za darmo.',
      },
      {
        q: 'Czy OptykCRM jest programem w języku polskim?',
        a: 'Tak. OptykCRM jest programem dla salonów optycznych w całości po polsku. Działa w przeglądarce, pod adresem app.optykcrm.pl.',
      },
      {
        q: 'Czy mogę wypróbować program dla optyka za darmo?',
        a: 'Tak. OptykCRM w chmurze działa 5 dni za darmo, ze wszystkimi funkcjami. Nie podajesz karty płatniczej, a po okresie próbnym dane zostają na koncie.',
      },
      {
        q: 'Ile kosztuje program dla optyka OptykCRM?',
        a: 'Warunki OptykCRM ustalamy indywidualnie, po kontakcie z nami. Po 5 dniach za darmo nie ma automatycznej płatności. Napisz do nas przez stronę kontaktową.',
      },
      {
        q: 'Czy dane salonu w OptykCRM są bezpieczne?',
        a: 'OptykCRM oddziela dane każdego salonu od danych innych salonów. Połączenie używa HTTPS, a hasła są zapisywane jako skrót. Serwer stoi w UE (Hetzner, Helsinki), a program nie używa analityki ani reklam.',
      },
    ],
  },
  {
    title: 'Zlecenia i recepty',
    items: [
      {
        q: 'Jak prowadzić zlecenia na okulary z receptą w programie?',
        a: 'W OptykCRM zlecenie to jeden formularz: recepta dla oka prawego i lewego, oprawka, szkła i usługi. Program liczy sumę, zaliczkę i kwotę do zapłaty. Zlecenie dostaje numer w formacie ZL/rok/numer albo Twój własny.',
      },
      {
        q: 'Czy program dla optyka zapisuje receptę SPH, CYL, oś, ADD i PD?',
        a: 'Tak. OptykCRM zapisuje te wartości osobno dla oka prawego (OP) i lewego (OL). Dla okularów progresywnych program pokazuje dwie tabele: do dali oraz do bliży z wartością ADD.',
      },
      {
        q: 'Jakie rodzaje zleceń obsługuje OptykCRM?',
        a: 'OptykCRM obsługuje okulary do dali, okulary do bliży, okulary progresywne i soczewki kontaktowe. Każdy rodzaj ma własny układ recepty w zleceniu.',
      },
      {
        q: 'Jak wydrukować zlecenie na okulary dla klienta?',
        a: 'OptykCRM drukuje zlecenie na A5 albo na kopercie C5. Wydruk ma część dla salonu (umowa-zlecenie z receptą) i odcinek dla klienta. Dane salonu program bierze z ustawień.',
      },
    ],
  },
  {
    title: 'Magazyn',
    items: [
      {
        q: 'Czy program dla optyka ma magazyn oprawek i szkieł?',
        a: 'Tak. Magazyn OptykCRM obejmuje oprawki, szkła, soczewki i akcesoria. Program zapisuje też historię ruchów magazynowych.',
      },
      {
        q: 'Czy stan magazynu zmienia się po zapisaniu zlecenia?',
        a: 'Tak. W OptykCRM stan magazynu zmniejsza się przy zapisie zlecenia. Gdy usuniesz zlecenie, towar wraca na stan.',
      },
      {
        q: 'Jak zrobić inwentaryzację w salonie optycznym w programie?',
        a: 'OptykCRM ma inwentaryzację (spis z natury) z wydrukiem. Program zapisuje wynik spisu i ruchy magazynowe. Więcej opisuje poradnik o inwentaryzacji w salonie optycznym.',
      },
    ],
  },
  {
    title: 'SMS i opinie',
    items: [
      {
        q: 'Jak wysyłać przypomnienia SMS o wizycie u optyka?',
        a: 'W OptykCRM dodajesz wizytę klientowi, a program wysyła przypomnienie SMS automatycznie. Klient musi mieć zgodę na SMS. Program sprawdza zaplanowane wysyłki co 5 minut.',
      },
      {
        q: 'Jak zbierać opinie w Google w salonie optycznym?',
        a: 'OptykCRM wysyła klientowi SMS z prośbą o opinię w Google. Po wizycie prośba wychodzi automatycznie. Po odbiorze okularów wysyłasz ją jednym kliknięciem.',
      },
      {
        q: 'Jakiego dostawcy SMS używa OptykCRM?',
        a: 'OptykCRM współpracuje z SMSAPI.pl i SMSPlanet. Klucz dostawcy wpisujesz w ustawieniach. SMS-y wysyłasz ze swojego konta u dostawcy, więc ich koszt rozliczasz z nim.',
      },
      {
        q: 'Czy mogę wysłać SMS do wybranych klientów naraz?',
        a: 'Tak. OptykCRM ma wysyłki grupowe do wybranych klientów i szablony wiadomości z polami. Każdy SMS ma status: wysłany albo błąd. Przy błędzie program ponawia wysyłkę.',
      },
    ],
  },
  {
    title: 'Wersja Windows i dane',
    items: [
      {
        q: 'Czy program dla optyka działa bez internetu?',
        a: 'Tak, wersja OptykCRM dla Windows. Wymaga internetu tylko do jednorazowej aktywacji, potem działa bez internetu. Dane zostają w lokalnej bazie PostgreSQL na komputerze w salonie.',
      },
      {
        q: 'Na ilu komputerach mogę używać OptykCRM dla Windows?',
        a: 'Licencja OptykCRM dla Windows dotyczy 1 komputera na konto. Limit można zmienić — skontaktuj się z nami. Licencja jest bezterminowa.',
      },
      {
        q: 'Jak dostać wersję OptykCRM na Windows?',
        a: 'Instalator OptykCRM dla Windows przekazujemy po zakupie licencji. Skontaktuj się z nami przez stronę kontaktową. Aktywacja działa dla kont opłaconych, nie w okresie próbnym.',
      },
      {
        q: 'Czy w wersji Windows loguję się tak samo jak w chmurze?',
        a: 'Tak. W OptykCRM dla Windows logujesz się tym samym e-mailem i hasłem co na koncie w chmurze.',
      },
    ],
  },
];
