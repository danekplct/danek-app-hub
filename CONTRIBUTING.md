# Współtworzenie

## Zmiany

1. Utwórz krótki branch tematyczny.
2. Zachowaj UTF-8, LF, wcięcie 2 spacje i końcowy newline.
3. Korzystaj z istniejących tokenów semantycznych zamiast surowych kolorów w komponentach.
4. Nie dodawaj skryptów, fontów ani obrazów z zewnętrznych CDN.
5. Uruchom `pnpm check` przed wysłaniem pull requesta.

## Pull request

Opis powinien zawierać zakres, sposób testowania, wpływ na dostępność i wpływ na bezpieczeństwo. Zmiana linku do aplikacji wymaga sprawdzenia dokładnego hosta docelowego.

## Definition of Done

- interfejs działa od szerokości 320 px i przy powiększeniu 200%,
- pełny przepływ jest dostępny z klawiatury,
- jasny i ciemny motyw zachowują kontrast WCAG AA,
- ruch respektuje `prefers-reduced-motion`,
- CSP pozostaje bez `unsafe-inline`, `unsafe-eval` i wildcardów,
- `pnpm check` kończy się powodzeniem.
