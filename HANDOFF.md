# Stan projektu

Ostatnia aktualizacja: 14.12.2026, etap 4 ukończony, PK4 zaakceptowany.

## W skrócie

Etapy 1–4 są ukończone. Użytkownik zaakceptował wszystkie punkty kontrolne, **PK1–PK4**. Następny jest etap 5: redakcja tekstów, testy końcowe, Lighthouse i README.

## Następne zadanie

**Zadanie 5.1: końcowa redakcja wszystkich tekstów** (specyfikacja, punkt 23, skill `miodkuj`).

1. Przeczytaj `BRAND_VOICE.md` i punkt 8 specyfikacji. Zbierz teksty z `src/data`, stron w `src/app`, formularza, asystenta (także tryb demo), błędów i metadanych.
2. Popraw teksty. Testy szukają części z nich po treści, więc przy zmianie zaktualizuj też `tests/`.
3. Na końcu usuń samotne litery z końców wierszy (A9 w `VISUAL_AUDIT.md`): twarda spacja po „i”, „z”, „o”, „w”, „a”, „u”. Teksty są w `src/data` i bezpośrednio w JSX, sposób trzeba dopiero wybrać.

## Ukończone

- Dokumenty: `PROJECT_PLAN.md`, `DESIGN_SYSTEM.md`, `BRAND_VOICE.md`, `IMAGE_BRIEFS.md`.
- Konfiguracja projektu, tokeny, krój Kurier, logotyp, 28 zdjęć i kadr pionowy do hero.
- Strona główna, menu mobilne, stopka.
- `/projekty` z filtrem i sześć stron realizacji z przekrojem i galerią.
- `/studio`, `/oferta`, `/proces`, `/kontakt`, strona 404 i strona błędu.
- Metadane podstron, Open Graph, `sitemap.ts`, `robots.ts`.
- `/konsultacja`: formularz w pięciu krokach (`src/components/forms`, `src/lib/consultation`).
- Asystent inwestora: `POST /api/asystent` (`src/lib/assistant`) i interfejs (`src/components/ai`).
- `/polityka-prywatnosci` opisuje formularz i asystenta.
- Audyt wizualny i dwie iteracje poprawek: `VISUAL_AUDIT.md`. Z 14 problemów poprawiono 13, A9 przeszło do 5.1.
- Menu mobilne z ikoną zamiast napisu (zadanie 4.4).
- Testy Playwright w `tests/`. `corepack pnpm test` najpierw buduje stronę.

## W toku

- **5.4:** `.env.example` gotowy, brak README.

## Nie istnieje

`README.md`.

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

- **Numery tylko przy etapach procesu.** Usługi nie mają kolejności, więc nie mają numerów. Aktywną usługę na stronie głównej wyróżnia kolor, nie przesunięcie.
- **Poziome zdjęcie w pionowej ramce** liczy `sizes` przez `coverWidth()` (`src/lib/cover-sizes.ts`). Bez tego jest nieostre.
- **Zrzuty:** strony robi `scripts/screenshots.mjs`, a kroki formularza, menu, galerię, 404 i pomiar celów dotykowych `scripts/screenshots-states.mjs` (te same zmienne, argumenty: etykieta i szerokości). Pierwszy skrypt robi próbny zrzut całej strony, bo bez niego pierwsze zdjęcie bywa puste. To wada zrzutu, nie strony.

### Formularz i asystent

- **Znaczniki:** okrągłe przy jednej odpowiedzi, kwadratowe przy wielu.
- **„Wyczyść odpowiedzi” prosi o potwierdzenie** w miejscu przycisku, focus trafia na „Zostaw”.
- **Lista kroków jest formularzem.** Otwarty wiersz ma pola, wypełnione mają „Zmień”, a w kroku 5 cała lista staje się podsumowaniem.
- **Asystent jest przed krokiem „Kontakt”**, w wierszu bez numeru. Decyzja użytkownika: nie trzeba podawać danych, żeby dostać brief. Edycja kroków 1–3 zamyka asystenta, więc wynik zawsze pasuje do odpowiedzi.
- **Przycisk „Konsultacja” w nagłówku** na każdej szerokości, na telefonie obok ikony menu, nie w środku. To główna akcja strony, a wejście do formularza było wcześniej trudne do znalezienia.
- **Menu mobilne otwiera ikona trzech linii**, zamyka krzyżyk w tym samym miejscu (życzenie użytkownika). Nazwy dla czytników: „Menu” i „Zamknij menu”.
- Pięć pozycji menu ze specyfikacji zostało bez zmian.
- Odpowiedzi są w `sessionStorage`, dane kontaktowe tylko w pamięci karty. Po odświeżeniu formularz wraca najdalej do kroku 4. Formularz niczego nie wysyła i mówi o tym.
- Błędy pól pojawiają się po „Dalej” i znikają podczas poprawiania. Na podsumowanie wchodzi się tylko przez walidację wszystkich kroków.
- Asystent: bez klucza działa tryb `demo` według stałych reguł. Z kluczem `claude-opus-5-5`, `effort: low`, `max_tokens` 4000, bez ponawiania, limit czasu 50 s. Po odmowie modelu API ponawia zapytanie na modelu zastępczym (`fallbacks: 'default'`).
- Limity: 5 zapytań na 10 minut z adresu IP i `ASSISTANT_DAILY_LIMIT` (domyślnie 50) wywołań modelu dziennie, potem tryb demo. Są w pamięci, osobno dla każdej instancji serwera. Zapisz to w README jako ograniczenie.
- Prompt injection: odpowiedzi idą jako JSON oznaczony jako dane, ze znakiem `<` zamienionym na kod. E-maile i telefony są usuwane z opisów, wynik jest zwykłym tekstem.
- Testy uruchamiają dwie kopie strony: bez klucza i z lokalną atrapą API (`tests/fake-claude-api.mjs`). Nadpisują zmienne `ANTHROPIC_*`, więc nie użyją prawdziwego klucza.

## Wyniki testów (14.12.2026)

| Sprawdzenie                                    | Wynik                                                                                                                                              |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| ESLint, typecheck, Prettier, build produkcyjny | Przechodzą                                                                                                                                         |
| Testy Playwright                               | 52 przeszły, 19 pominiętych celowo (dotyczą tylko komputera albo tylko telefonu)                                                                   |
| 14 adresów na 6 szerokościach                  | W testach: kod 200, bez poziomego przewijania i błędów konsoli                                                                                     |
| Cele dotykowe (odnośniki i przyciski)          | Min. 48 px na 10 adresach i 6 szerokościach. Otwarte menu zmierzone osobno na 320–767 px. Pomiar nie obejmuje galerii i dalszych kroków formularza |
| Ostrość zdjęć po poprawkach                    | Zmierzona na `/`, `/oferta` i `/studio`. Powiększane są tylko duże zdjęcia otwierające na ekranach 2x i 3x (do 1,42 raza)                          |
| Zrzuty                                         | 390 i 1440 px obejrzane dokładnie, 375, 768, 1024 i 1920 px wybiórczo                                                                              |
| Nagłówek i menu po zmianie ikony               | Obejrzane na 320, 375, 390, 768, 1024, 1440 i 1920 px, bez przewijania w bok także na 320 px                                                       |
| Detektor Impeccable                            | Bez uwag                                                                                                                                           |
| Asystent z prawdziwym modelem                  | Nie wykonano: wymaga klucza i zgody na koszt. Sprawdzony tylko tryb demo i atrapa API                                                              |
| Strona błędu i przycisk „Wczytaj ponownie”     | Nie wykonano                                                                                                                                       |
| Lighthouse                                     | Nie wykonano, zadanie 5.3                                                                                                                          |

## Znane problemy

- **A9:** pojedyncze litery zostają na końcach wierszy. Do zrobienia w 5.1.
- **Duże zdjęcia otwierające** są lekko nieostre na telefonach i tabletach o wysokiej rozdzielczości. Pliki mają ok. 2048 px, nowe wymagają płatnego generowania i zgody.
- **P13:** filtr telefonów usuwa z opisów też inne ciągi 9–15 cyfr. Świadomy kompromis.
- **P14:** jakość tekstów prawdziwego modelu jest nieznana. Próba wymaga klucza w `.env.local` i zgody użytkownika, koszt to najwyżej ok. 10 centów za wywołanie.
- Bez `NEXT_PUBLIC_SITE_URL` mapa strony i adresy kanoniczne wskazują `http://localhost:3000`. Ustaw zmienną przed wdrożeniem.
- Pełna lista, także zamkniętych problemów: koniec `TASKS.md`.
