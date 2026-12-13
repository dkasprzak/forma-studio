# Stan projektu

Ostatnia aktualizacja: 13.12.2026, PK2 zaakceptowany.

## W skrócie

Etapy 1 i 2 są ukończone, użytkownik zaakceptował **PK1** i **PK2** 13.12.2026. Działają wszystkie podstrony. Następny jest etap 3: formularz konsultacji i asystent AI, aż do PK3.

## Następne zadanie

**Zadanie 3.1: schemat Zod i stan formularza** (specyfikacja, punkt 15).

1. Sprawdź w Context7 aktualne API Zod 4, React Hook Form i `@hookform/resolvers`.
2. Opisz schemat każdego z pięciu kroków. Nazwy i kolejność kroków są w `src/data/consultation.ts`. Ustalenia są niżej, w sekcji „Ustalenia do etapu 3”.
3. Dodaj zapis odpowiedzi w `sessionStorage`, bez danych kontaktowych.
4. Przejdź do 3.2 i zastąp formularzem wprowadzenie w `src/app/konsultacja/page.tsx`.

Asystenta (3.3, 3.4) zbuduj i sprawdź najpierw w trybie demonstracyjnym. Wywołanie płatnego API wymaga zgody użytkownika.

## Ukończone

- Dokumenty: `PROJECT_PLAN.md`, `DESIGN_SYSTEM.md`, `BRAND_VOICE.md`, `IMAGE_BRIEFS.md`.
- Konfiguracja projektu, tokeny, krój Kurier, logotyp, 28 zdjęć i kadr pionowy do hero.
- Strona główna, menu mobilne, stopka.
- `/projekty` z filtrem i sześć stron realizacji z przekrojem i galerią.
- `/studio`, `/oferta`, `/proces`, `/kontakt`, strona 404 i strona błędu.
- Metadane podstron, Open Graph, `sitemap.ts`, `robots.ts`.

## W toku

- **2.7 `/polityka-prywatnosci`:** opisuje stronę bez formularza. Po 3.1–3.4 zmień `src/data/privacy.ts`.
- **`/konsultacja`:** tylko wprowadzenie z listą kroków i informacją, że formularz jest w przygotowaniu.
- **5.4:** `.env.example` gotowy, brak README.

## Nie istnieje

Formularz, asystent, testy Playwright w repozytorium, `VISUAL_AUDIT.md`, `README.md`.

## Najważniejsze decyzje

- **Kierunek A, Swiss Editorial**, z motywem linii terenu. Uzasadnienie w `PROJECT_PLAN.md`.
- **Chłodne tło `#EDEFEB`** zamiast kremowego z briefu. Jeden krój: Kurier (licencja GUST w `src/fonts`, pliki przemianowane na `forma-kurier-*` po konwersji do WOFF2).
- **Bez rozjechanych układów.** Użytkownika nie przekonują przesunięcia i schodki. Zasada wyrównania jest w `DESIGN_SYSTEM.md`, sekcja „Siatka i odstępy”. Wspólne ramki pary 4 + 8 kolumn są w `src/components/projects/frames.ts`.
- **Galerie w pełnych rzędach.** Dozwolone układy zdjęć: `full`, `half` + `half`, `narrow` + `wide`. Pionowy detal (pole `detail`) stoi obok listy materiałów.
- **`/studio` mówi wprost, że pracowni nie ma**, i wymienia, czego nie robi. Bez osób i osiągnięć.
- **Hero ma dwa kadry.** Na telefonie jest osobny plik pionowy z wyższym niebem (`hero-photo.tsx`), na większych ekranach zdjęcie jest powiększone o 10%, żeby drzewa nie wchodziły pod menu.
- **Zdjęcia:** Higgsfield `gpt_image_2`. Użytkownik zgodził się na 16 kredytów, wydano 14,5.
- **TypeScript 5 i ESLint 9**, nie najnowsze, ze względu na `eslint-config-next`.
- **Repozytorium Git** założone 13.12.2026, gałąź `main`, remote `origin` na GitHubie. Zrzuty z `artifacts/` są poza repozytorium.
- **Nagłówek nie jest przyklejony.** Na końcu każdej strony jest nawigacja w stopce.

### Ustalenia do etapu 3

- Odpowiedzi formularza trzymamy w `sessionStorage`, bez danych kontaktowych. Dane kontaktowe są tylko w pamięci karty. Musi to opisywać polityka prywatności.
- Pola opcjonalne mogą zostać puste, strona główna obiecuje to wprost („zostaw puste pole”).
- Formularz niczego nie wysyła i mówi o tym w podsumowaniu. Na końcu: kopiowanie podsumowania i asystent.
- Asystent: `POST /api/asystent`, wynik o stałej strukturze (brief, potrzeby, zagadnienia, dokumenty, kroki) w trybie `ai` albo `demo`. Tryb demonstracyjny jest deterministyczny i liczony na serwerze.
- Model: `claude-opus-5-5` z `effort: low`, ustrukturyzowany wynik, limit długości pól, limit na IP i dzienny (`ASSISTANT_DAILY_LIMIT`). Limity w pamięci działają na pojedynczą instancję serwera, zapisz to w README jako ograniczenie.
- Prompt injection: dane użytkownika jako JSON oznaczony jako dane, usuwanie e-maili i telefonów z pól opisowych, wynik renderowany jako zwykły tekst.

## Wyniki testów (13.12.2026)

| Sprawdzenie                                   | Wynik                                                                                   |
| --------------------------------------------- | --------------------------------------------------------------------------------------- |
| ESLint, typecheck, build produkcyjny          | Przechodzą, 18 stron statycznych                                                        |
| 14 adresów na 6 szerokościach                 | Kod 200, bez poziomego przewijania i błędów konsoli                                     |
| Odnośniki wewnętrzne i kotwice `/oferta`      | Wszystkie działają                                                                      |
| Metadane                                      | Każda podstrona ma własny tytuł, opis, adres kanoniczny i obraz                         |
| Filtr projektów                               | 5 filtrów działa, krawędzie zdjęć zmierzone przy 1, 3 i 4 wynikach                      |
| Galeria na 6 stronach realizacji              | Enter, strzałka w prawo i Esc działają, focus wraca na zdjęcie                          |
| 404 i strona błędu                            | Kod 404, strona błędu pokazuje się po wyjątku. Przycisk „Wczytaj ponownie” niekliknięty |
| Zrzuty podstron                               | Obejrzane na szerokościach kontrolnych                                                  |
| Testy automatyczne w repozytorium, Lighthouse | Nie wykonano: testy powstaną w 3.5, Lighthouse w 5.3                                    |

Sprawdzenia w przeglądarce zrobiły jednorazowe skrypty, na serwerze deweloperskim. Trzeba je odtworzyć jako testy w zadaniu 3.5.

## Znane problemy

- **P12:** odnośniki w stopce i część odnośników tekstowych mają mniej niż 48 px wysokości. Do sprawdzenia w 4.1.
- Bez `NEXT_PUBLIC_SITE_URL` mapa strony i adresy kanoniczne wskazują `http://localhost:3000`. Ustaw zmienną przed wdrożeniem.
- Niezapisane zmiany użytkownika sprzed sesji: `CLAUDE.md` i `.claude/settings.json`. Nie weszły do commita.
- Pełna lista, także zamkniętych problemów: koniec `TASKS.md`.
