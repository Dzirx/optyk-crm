# optykcrm za wspólnym proxy Caddy (Mikrus)

Dziś `optyk_crm_app` zajmuje port 80 serwera (`ports: "80:3000"`) i Cloudflare łączy się z nim po HTTP (tryb SSL: Flexible).
Na tym samym serwerze ma działać też druga strona, więc porty 80/443 przejmuje wspólne proxy Caddy (`/root/docker/eximcars/proxy`,
pliki w repozytorium eximcars: `deploy/proxy/`). optykcrm dołącza do niego własnym plikiem `deploy/optykcrm.caddy`.

**Kodu aplikacji ani obrazu nie zmieniasz.** `NEXTAUTH_URL` i `NEXT_PUBLIC_APP_URL` mają już `https://optykcrm.pl`,
`AUTH_TRUST_HOST=true` jest ustawione. `X-Forwarded-For` (limity aktywacji licencji i logowania) Caddy zachowuje od Cloudflare.

## Co zmienić

Na serwerze plik jest w `/root/docker/optyk/docker-crm-optyk.yaml` (nie w `docker-optyk.yaml` z repo – ten jest nieaktualny):

```diff
     ports:
-      - "80:3000"      # Cloudflare (optykcrm.pl)
+      - "127.0.0.1:3000:3000"   # tylko wspólne proxy Caddy
```

Przy `up -d app` odtwarza się tylko kontener aplikacji (kilka sekund przerwy). Baza i jej wolumen zostają.

## Cloudflare (domena optykcrm.pl)

1. **SSL/TLS → Origin Server → Create Certificate** (hosty `optykcrm.pl, *.optykcrm.pl`, 15 lat). Zapisz *Origin Certificate*
   i *Private Key* (klucz widać tylko raz) jako `optykcrm.pl.pem` i `optykcrm.pl.key`. Nie wklejaj ich do czatów ani repozytorium.
2. Tryb SSL zmień na **Full (strict)** dopiero w kroku 4 poniżej. Przed przełączeniem ma zostać taki, jaki jest (prawdopodobnie Flexible).
   Flexible + Caddy (przekierowanie HTTP→HTTPS) = pętla przekierowań, dlatego zmiana ma być tuż po starcie Caddy.

## Kolejność (kilkadziesiąt sekund przerwy)

Warunek: proxy jest przygotowane według `docs/WDROZENIE-MIKRUS.md` w repo eximcars (`/root/docker/eximcars/proxy` z `Caddyfile`,
`docker-compose.yml`, `certs/`, `sites/`), a certyfikat optykcrm leży w `/root/docker/eximcars/proxy/certs/`.

```bash
# 1) plik strony dla proxy (z laptopa):
scp deploy/optykcrm.caddy root@mikrus:/root/docker/eximcars/proxy/sites/

# 2) na serwerze: zmiana portu i odtworzenie aplikacji (port 80 się zwalnia)
cd /root/docker/optyk
cp docker-crm-optyk.yaml docker-crm-optyk.yaml.bak
nano docker-crm-optyk.yaml                     # "80:3000" → "127.0.0.1:3000:3000"
docker compose -f docker-crm-optyk.yaml up -d app

# 3) start proxy (zajmuje 80/443)
cd /root/docker/eximcars/proxy && docker compose up -d && docker compose logs --tail 20 caddy

# 4) od razu w Cloudflare: SSL/TLS → Full (strict)

# 5) sprawdzenie
curl -I https://optykcrm.pl                    # 200 albo przekierowanie na logowanie
```

## Powrót

```bash
cd /root/docker/eximcars/proxy && docker compose down
cd /root/docker/optyk && cp docker-crm-optyk.yaml.bak docker-crm-optyk.yaml
docker compose -f docker-crm-optyk.yaml up -d app    # znów port 80
# Cloudflare: tryb SSL z powrotem na Flexible
```

## Stan na 29.11.2026

Przełączenie wykonane i sprawdzone: `optykcrm.pl` działa przez wspólny Caddy, tryb Cloudflare to Full (Strict), eximcars.pl bez zmian.
Opis działania: sekcja „Serwer produkcyjny: Cloudflare + wspólny Caddy” w `README.md`.

## Do uporządkowania w tym repo

- `docker-optyk.yaml` ma obraz `24.0` i port `80:3000`, a na serwerze działa `28.0` z portem `127.0.0.1:3000:3000` (plik na serwerze nazywa się `docker-crm-optyk.yaml`).
- `*.key`, `*.pem` i `mikrus.env` są już w `.gitignore` i `.dockerignore`.
