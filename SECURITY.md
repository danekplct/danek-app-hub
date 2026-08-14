# Bezpieczeństwo

## Założenia

Strona jest statycznym katalogiem aplikacji. Nie przyjmuje danych użytkownika, nie używa API, ciasteczek, analityki ani zewnętrznych skryptów. Jedyną zapisywaną lokalnie informacją jest niesensytywny wybór motywu.

## Zabezpieczenia

- restrykcyjny Content Security Policy bez `unsafe-inline` i `unsafe-eval`,
- brak zależności uruchomieniowych i zewnętrznych zasobów,
- nagłówki HSTS, `nosniff`, `DENY`, `no-referrer` i ograniczony `Permissions-Policy`,
- `Cross-Origin-Opener-Policy` i `Cross-Origin-Resource-Policy`,
- obsługa wyłącznie metod `GET` oraz `HEAD`,
- brak sekretów w kodzie i konfiguracji.

## Zgłaszanie podatności

Nie publikuj szczegółów podatności w publicznym Issue. Użyj prywatnego zgłoszenia **Security → Report a vulnerability** w repozytorium GitHub. W opisie podaj wpływ, kroki reprodukcji i proponowaną poprawkę, jeśli jest znana.

Nie umieszczaj w zgłoszeniu tokenów, danych osobowych ani dokumentów użytkowników.
