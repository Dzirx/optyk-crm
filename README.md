# Optyk CRM

CRM dla salonów optycznych. Aplikacja zawiera:

- klientów (dane kontaktowe, zgoda na SMS),
- wizyty z automatycznymi SMS: przypomnienie i prośba o opinię,
- zlecenia z receptą (OD/OS), oprawami i soczewkami oraz wydruk zlecenia,
- magazyn,
- wiadomości SMS do wybranych klientów,
- wysyłkę SMS przez SMSAPI lub SMSPlanet (dostawcę wybiera się w ustawieniach salonu).

Interfejs jest w języku polskim (i angielskim).

## Stos technologiczny

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4
- PostgreSQL i Prisma 6 (schemat synchronizowany przez `prisma db push`, bez migracji)
- NextAuth v5 (logowanie e-mail i hasło), zod 4
- Wersja Windows: Electron i lokalny PostgreSQL (katalog `desktop/`)

## Uruchomienie lokalne

Wymagania: Node.js 20 (taka wersja jest w `Dockerfile`), Docker.

```bash
npm install
docker run -d --name optyk-pg -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=optyk_crm \
  -p 5432:5432 postgres:16-alpine
```

Utwórz plik `.env.local` z co najmniej:

```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/optyk_crm
AUTH_SECRET=<openssl rand -base64 32>
CRON_SECRET=<openssl rand -base64 32>
ROOT_USER_EMAIL=admin@example.pl
ROOT_USER_PASSWORD=<hasło>
ROOT_USER_NAME=Administrator
```

Następnie:

```bash
npx prisma db push      # utworzenie tabel
npm run db:seed         # konto administratora z ROOT_USER_*
npm run dev             # http://localhost:3000
```

`npm run dev` i `npm run start` uruchamiają przy starcie także `db:seed:auto`.

## Zmienne środowiskowe

| Zmienna | Wymagana | Opis |
|---|---|---|
| `DATABASE_URL` | tak | Adres połączenia z PostgreSQL. |
| `AUTH_SECRET` | tak | Sekret NextAuth do podpisywania sesji. Czytany przez NextAuth, nie przez kod aplikacji. |
| `AUTH_TRUST_HOST` | za proxy | Ustaw `true`, gdy aplikacja działa za reverse proxy. Czytana przez NextAuth. |
| `CRON_SECRET` | nie | Token ręcznego uruchomienia wysyłki `GET /api/cron/send-scheduled-sms`. Harmonogram wbudowany go nie potrzebuje. |
| `SMS_SCHEDULER` | nie | `off` wyłącza wbudowany harmonogram SMS, `on` włącza go lokalnie. Domyślnie: włączony w produkcji. |
| `ROOT_USER_EMAIL` | tak | E-mail konta administratora tworzonego przez seed. |
| `ROOT_USER_PASSWORD` | tak | Hasło tego konta. |
| `ROOT_USER_NAME` | tak | Nazwa tego konta. Brak którejkolwiek zmiennej `ROOT_USER_*` kończy seed błędem (a w kontenerze zatrzymuje start). |
| `CONTACT_EMAIL` | nie | E-mail pokazywany po końcu okresu próbnego. Domyślnie pusty. |
| `CONTACT_PHONE` | nie | Telefon pokazywany po końcu okresu próbnego. Domyślnie pusty. |
| `TRIAL_DAYS` | nie | Długość okresu próbnego w dniach. Domyślnie `5`. |
| `APP_TIME_ZONE` | nie | Strefa czasowa dat i godzin. Domyślnie `Europe/Warsaw`. |
| `LICENSE_PRIVATE_KEY_B64` | dla wersji Windows | Klucz prywatny (Ed25519, PEM w base64) do podpisywania licencji. Bez niego aktywacja Windows nie działa. |
| `OPTYK_EDITION` | nie | `desktop` włącza tryb wersji Windows (bez rejestracji i okresu próbnego). Ustawia ją instalator, nie ustawiaj jej w chmurze. |
| `NODE_ENV` | nie | Standardowa zmienna Node.js. Obraz Dockera ustawia `production`. |

Zmienne tylko dla wersji Windows (ustawia je program, nie ręcznie): `LOCAL_USER_EMAIL`, `LOCAL_USER_PASSWORD`, `LOCAL_USER_NAME`.
Zmienne tylko dla programistów (`desktop/src/main.js`): `OPTYK_LICENSE_SERVER`, `OPTYK_MACHINE_ID`, `OPTYK_PG_BIN_DIR`, `OPTYK_RESOURCES_DIR`, `OPTYK_DEBUG`.

Pliki `.env*` nie należą do repozytorium. Nie umieszczaj w nich danych klientów.

## Wdrożenie (Docker)

Obraz budowany jest z `Dockerfile` (Node 20, tryb `standalone`). Kontener startuje przez `entrypoint.sh`:

1. `npx prisma db push --skip-generate` — synchronizacja schematu bazy przy każdym starcie,
2. `npx tsx lib/db/seed.ts --silent` — utworzenie administratora, jeśli go nie ma,
3. `node server.js` — aplikacja na porcie 3000.

Skrypt działa z `set -e`. Błąd w kroku 1 lub 2 zatrzymuje start kontenera.

Uwaga: `db push` bez `--accept-data-loss` zatrzyma start, gdy zmiana schematu usuwa dane. Przed wdrożeniem takiej zmiany sprawdź dane w bazie.

Baza PostgreSQL musi być dostępna pod `DATABASE_URL`. Przykładowy plik `docker-optyk.yaml` pokazuje układ z bazą i aplikacją.

### Serwer produkcyjny: Cloudflare + wspólny Caddy (Mikrus)

Strona informacyjna i panel to **jedna aplikacja i jeden kontener**. Rozdziela je nazwa domeny:

| Domena | Co pokazuje |
|---|---|
| `optykcrm.pl`, `www.optykcrm.pl` | strona informacyjna: `/`, `/funkcje`, `/jak-to-dziala`, `/kontakt`, `/polityka-prywatnosci`, `/cookies`. Próby wejścia w panel i logowanie są przekierowywane na `app.optykcrm.pl`. |
| `app.optykcrm.pl` | panel i logowanie: `/login`, `/register`, `/dashboard`, `/customers`, `/visits`, `/work-orders`, `/inventory`, `/messages`, `/settings`, `/admin`. Strona informacyjna jest przekierowywana na `optykcrm.pl`, a `/` prowadzi do panelu lub logowania. Cała domena ma `noindex`. |

Reguły rozdziału są w `lib/host-routing.ts` (z testami `tests/unit/host-routing.test.ts`) i działają w `proxy.ts`. Na `localhost` i w wersji Windows podziału nie ma.
API (`/api/*`) działa na obu domenach. Wersja Windows aktywuje licencję pod `https://optykcrm.pl/api/license/activate`, więc ten adres zostaje bez przekierowań.

```
Przeglądarka → Cloudflare (HTTPS) → Caddy na serwerze (80/443, certyfikat Cloudflare Origin)
             → kontener optyk_crm_app na 127.0.0.1:3000 → baza optyk_crm_postgres
```

| Element | Gdzie | Opis |
|---|---|---|
| Aplikacja i baza | `/root/docker/optyk/docker-crm-optyk.yaml` | Aplikacja publikuje port tylko na `127.0.0.1:3000`. Plik `docker-optyk.yaml` w repozytorium to przykład, a nie kopia pliku z serwera. |
| Proxy Caddy | `/root/docker/eximcars/proxy/` | Wspólne dla wszystkich stron. Nie należy do tego projektu. Nie zmieniaj jego `Caddyfile`. |
| Plik strony | `/root/docker/eximcars/proxy/sites/optykcrm.caddy` | Kopia pliku `deploy/optykcrm.caddy` z repozytorium (trzy nazwy: główna, `www`, `app`). Caddy wczytuje go przez `import`. |
| Certyfikat | `/root/docker/eximcars/proxy/certs/optykcrm.pl.pem` i `.key` | Cloudflare Origin Certificate dla `optykcrm.pl` i `*.optykcrm.pl`, ważny do 2041. |
| Cloudflare | DNS, SSL/TLS | Rekordy `optykcrm.pl`, `www` i `app` z włączonym proxy. Tryb SSL: **Full (Strict)**. Tryb Flexible wpada w pętlę przekierowań. |
| `.env` na serwerze | `/root/docker/optyk/.env` | `APP_URL=https://app.optykcrm.pl` (z niego biorą się `NEXTAUTH_URL` i `NEXT_PUBLIC_APP_URL`). Dane operatora na stronach prawnych: `FIRMA_NAZWA`, `FIRMA_ADRES`, `FIRMA_NIP`, `CONTACT_EMAIL`, `CONTACT_PHONE`. |

Klucz prywatny (`*.key`), certyfikat (`*.pem`) i `mikrus.env` są w `.gitignore` i `.dockerignore`. Nie dodawaj ich do repozytorium ani do obrazu.

**Nowa wersja aplikacji.** Zmień tag obrazu w `docker-crm-optyk.yaml` na serwerze i uruchom:
`docker compose -f docker-crm-optyk.yaml up -d app`.
Zmienia się tylko kontener aplikacji. Baza i Caddy zostają bez zmian.

**Zmiana pliku strony Caddy.** Skopiuj `deploy/optykcrm.caddy` do `sites/` na serwerze, a potem:
```bash
cd /root/docker/eximcars/proxy
docker compose exec -T caddy caddy validate --config /etc/caddy/Caddyfile   # musi zwrócić „Valid configuration”
docker compose exec -T caddy caddy reload   --config /etc/caddy/Caddyfile
```
Bez poprawnej walidacji nie przeładowuj Caddy. Błąd w pliku wpływa na wszystkie strony na serwerze.

**Nowy certyfikat.** Cloudflare → SSL/TLS → Origin Server → Create Certificate (hosty `optykcrm.pl, *.optykcrm.pl`). Zapisz `optykcrm.pl.pem` i `optykcrm.pl.key`, skopiuj je do `proxy/certs/` (uprawnienia `600`) i przeładuj Caddy. Klucz widać w panelu tylko raz.

**Logowanie na serwer.** Serwer wymaga klucza SSH i hasła roota. Szczegóły dotyczące przełączenia z portu 80 na Caddy: `deploy/PRZELACZENIE-NA-PROXY.md`.

### Zaplanowane SMS

SMS z przypomnieniem i prośbą o opinię wysyła wbudowany harmonogram. Serwer w trybie produkcyjnym uruchamia go sam przy starcie (`instrumentation.ts`) i co 5 minut sprawdza zaległe SMS-y. Na serwerze nie trzeba ustawiać crona.

- Wyłączenie: `SMS_SCHEDULER=off` w `.env`. Lokalnie (`npm run dev`, testy) harmonogram jest domyślnie wyłączony; włączenie: `SMS_SCHEDULER=on`.
- Wersja Windows ma własny licznik w `desktop/src/backend.js`.
- Ręczne uruchomienie wysyłki (np. test):

```bash
curl -fsS -H "Authorization: Bearer $CRON_SECRET" https://TWOJA-DOMENA/api/cron/send-scheduled-sms
```

Endpoint odpowiada `401` przy złym tokenie i `500` przy braku `CRON_SECRET`. Każdy SMS jest rezerwowany przed wysłaniem, więc równoległe uruchomienia nie wyślą go dwa razy.

### Okres próbny i panel administratora

Nowe konto (rejestracja) ma 5 dni okresu próbnego (`TRIAL_DAYS`). Po tym czasie dostęp blokuje się, a użytkownik widzi dane z `CONTACT_EMAIL` i `CONTACT_PHONE`. Administrator zarządza kontami w panelu `/admin/businesses`: przedłuża dostęp, blokuje konta i zwalnia komputery wersji Windows. Konto administratora nie ma limitu dostępu.

## Wersja Windows

Katalog `desktop/` zawiera instalator Windows: Electron, lokalny PostgreSQL i ta sama aplikacja w trybie `OPTYK_EDITION=desktop`. Wersja nie ma rejestracji ani okresu próbnego. Program aktywuje się licencją podpisaną przez serwer w chmurze. Adres serwera jest w `desktop/package.json` (`optyk.licenseServer`).

Klucze licencji (jednorazowo):

```bash
node scripts/generate-license-keys.mjs
```

Skrypt zapisuje klucz publiczny w `desktop/src/license-public-key.js` i wypisuje klucz prywatny. Wpisz go do `LICENSE_PRIVATE_KEY_B64` na serwerze. Nie zapisuj go w repozytorium. Nowe klucze unieważniają wydane licencje.

Budowa instalatora (w Dockerze):

```bash
DOCKER_CONTEXT=desktop-linux desktop/build-windows.sh        # wynik: desktop/dist/
DOCKER_CONTEXT=desktop-linux desktop/build-windows.sh test   # test orkiestracji na Linuksie
```

Skrypt przerywa pracę, jeśli brakuje `desktop/src/license-public-key.js` lub `optyk.licenseServer`.

## Skrypty npm

```bash
npm run dev            # serwer deweloperski (najpierw seed)
npm run build          # prisma generate + next build
npm run start          # serwer produkcyjny (najpierw seed)
npm run lint           # ESLint
npm run db:push        # synchronizacja schematu z bazą (bez migracji)
npm run db:generate    # generowanie klienta Prisma
npm run db:seed        # konto administratora
npm run db:studio      # Prisma Studio
```

## Testy

```bash
npm run test:unit      # testy jednostkowe (node:test + tsx), bez Dockera
npm run test:e2e       # testy e2e: baza w Dockerze + serwer next dev + wszystkie suity
npm test               # oba powyższe
npm run test:edition   # opcjonalnie: edycje Windows/chmura na kompilacji produkcyjnej (wymaga `next build`)
```

Wymagania dla testów e2e:

- uruchomiony Docker Desktop (skrypty używają kontekstu `desktop-linux`),
- wolne porty: 3131 (aplikacja) i 55441 (Postgres),
- zainstalowane zależności (`npm install`).

Skrypt `tests/e2e/run.sh` sam tworzy jednorazową bazę (`postgres:16-alpine`, kontener `optyk-e2e-db`),
zakłada schemat, dodaje konto admina, tworzy klucze licencji w pamięci i uruchamia serwer.
Po testach zawsze usuwa serwer i kontener. Pliki `.env` nie są używane ani zmieniane.
Pojedyncza suita: `npm run test:e2e -- idor` (dostępne: `idor`, `fixes`, `trial`, `license`, `api`, `pagination`).

Nie uruchamiaj drugiego `next dev` w tym samym katalogu podczas `npm run test:e2e`.

## Licencja

Licencja: patrz plik LICENSE.
