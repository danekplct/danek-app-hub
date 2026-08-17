# Danek Apps

Strona startowa prowadząca do aplikacji:

- [Base64 PDF Decoder](https://base64-pdf-decoder.danekplct.workers.dev)
- [My Release Tracker](https://my-release-tracker.danekplct.workers.dev)
- [My Budget](https://my-budget.danekplct.workers.dev)

Interfejs jest zgodny ze style guide My Release Tracker: korzysta z tych samych tokenów, jasnego i ciemnego motywu, semantycznych kart oraz dostępnych kontrolek. Projekt nie używa frameworka UI ani zależności uruchomieniowych.

## Stos

- Cloudflare Workers i Static Assets
- TypeScript w trybie strict
- semantyczny HTML, CSS i lekki JavaScript
- pnpm i Wrangler

## Uruchomienie lokalne

Wymagane są Node.js 22+ i pnpm 10+.

```bash
pnpm install
pnpm dev
```

## Weryfikacja

```bash
pnpm check
```

Polecenie wykonuje kontrolę TypeScript, testy Node.js oraz suchą próbę wdrożenia Workera.

## Wdrożenie

### Cloudflare Workers Builds

1. Utwórz repozytorium GitHub i wypchnij gałąź `main`.
2. W Cloudflare wybierz **Workers & Pages → Create application → Import a repository**.
3. Wskaż repozytorium `danek-app-hub`.
4. Pozostaw domyślne polecenie wdrożenia `npx wrangler deploy` i zapisz konfigurację.

Nazwa projektu w Cloudflare musi odpowiadać polu `name` w `wrangler.jsonc`.

### Wrangler

Po uwierzytelnieniu CLI można też wdrożyć projekt ręcznie:

```bash
pnpm deploy
```

Projekt nie wymaga zmiennych środowiskowych ani sekretów.

## Bezpieczeństwo

Worker uruchamia się przed statycznymi assetami i ustawia CSP, HSTS, ochronę przed osadzaniem, `nosniff`, politykę referrera i ograniczony `Permissions-Policy`. Dozwolone są wyłącznie metody `GET` i `HEAD`; nieznane ścieżki zwracają własną stronę 404.

Szczegóły zgłaszania problemów znajdują się w [SECURITY.md](SECURITY.md).
