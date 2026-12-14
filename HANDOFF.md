# Stan projektu

Ostatnia aktualizacja: 14.12.2026, etap 5 ukończony.

## W skrócie

Wszystkie zadania z `TASKS.md` (etapy 1–5) są ukończone, punkty kontrolne PK1–PK4 zaakceptowane. Strona nie jest wdrożona.

## Następne zadanie

Plan nie ma kolejnych zadań. Dalszy krok wybiera użytkownik:

1. **Wdrożenie na Vercel** (wymaga zgody). Pierwszy krok: ustalić docelowy adres i ustawić `NEXT_PUBLIC_SITE_URL` przed buildem. Instrukcja jest w `README.md`.
2. **Próba asystenta z prawdziwym modelem** (P14, wymaga zgody na koszt). Pierwszy krok: użytkownik wpisuje `ANTHROPIC_API_KEY` do `.env.local`.

**Pytanie do użytkownika:** w hero jest „Porozmawiajmy o projekcie”, w zakończeniu strony „Opowiedz nam o inwestycji”. Oba odnośniki prowadzą do formularza. `BRAND_VOICE.md` chce jednej nazwy, specyfikacja podaje obie, więc zostały obie.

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
- Audyt wizualny i dwie iteracje poprawek: `VISUAL_AUDIT.md`. Wszystkie 14 problemów jest zamkniętych, A9 w zadaniu 5.1.
- Menu mobilne z ikoną zamiast napisu (zadanie 4.4).
- Końcowa redakcja tekstów, twarde spacje po pojedynczych literach, ikona strony (`src/app/icon.svg`), `README.md`.
- Testy Playwright w `tests/`. `corepack pnpm test` najpierw buduje stronę.

## W toku

Nic.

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

### Teksty i krój

- **Twarde spacje są zapisane w plikach źródłowych.** Po każdej zmianie tekstów uruchom `node scripts/keep-short-words.mjs`, potem Prettier. Brak twardej spacji wykrywają testy (`expectNoLooseShortWords`).
- **W testach wyrażenia regularne rozróżniają twardą spację**, zwykłe napisy nie. W regexach po pojedynczej literze używaj `\s`.
- **Pliki kroju są zmienione:** w oryginale twarda spacja miała 500 jednostek, zwykła 333. Teraz U+00A0 używa znaku zwykłej spacji, a nazwa wewnętrzna to `FormaKurier`. Nie podmieniaj ich na oryginalne.
- **„Ty” i „twój” małą literą**, zgodnie z `BRAND_VOICE.md`.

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
- Limity: 5 zapytań na 10 minut z adresu IP i `ASSISTANT_DAILY_LIMIT` (domyślnie 50) wywołań modelu dziennie, potem tryb demo. Są w pamięci, osobno dla każdej instancji serwera. README wymienia to jako ograniczenie.
- Prompt injection: odpowiedzi idą jako JSON oznaczony jako dane, ze znakiem `<` zamienionym na kod. E-maile i telefony są usuwane z opisów, wynik jest zwykłym tekstem.
- Testy uruchamiają dwie kopie strony: bez klucza i z lokalną atrapą API (`tests/fake-claude-api.mjs`). Nadpisują zmienne `ANTHROPIC_*`, więc nie użyją prawdziwego klucza.

## Wyniki testów (14.12.2026)

| Sprawdzenie                                               | Wynik                                                                                                                                                                                           |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ESLint, typecheck, Prettier, build produkcyjny            | Przechodzą                                                                                                                                                                                      |
| Testy Playwright                                          | 54 przeszły, 19 pominiętych celowo (dotyczą tylko komputera albo tylko telefonu)                                                                                                                |
| 14 adresów na 6 szerokościach                             | W testach: kod 200, bez poziomego przewijania i błędów konsoli                                                                                                                                  |
| Cele dotykowe (odnośniki i przyciski)                     | Min. 48 px na 10 adresach i 6 szerokościach. Otwarte menu zmierzone osobno na 320–767 px. Pomiar nie obejmuje galerii i dalszych kroków formularza                                              |
| Ostrość zdjęć po poprawkach                               | Zmierzona na `/`, `/oferta` i `/studio`. Powiększane są tylko duże zdjęcia otwierające na ekranach 2x i 3x (do 1,42 raza)                                                                       |
| Zrzuty po redakcji                                        | Strona główna, `/studio`, `/oferta`, `/proces`, `/konsultacja`, „Apartament 07” na 6 szerokościach, w większości pomniejszone. Kroki formularza na 390 px. `artifacts/screenshots/etap5-teksty` |
| Nagłówek i menu po zmianie ikony                          | Obejrzane na 320, 375, 390, 768, 1024, 1440 i 1920 px, bez przewijania w bok także na 320 px                                                                                                    |
| Detektor Impeccable                                       | Bez uwag w etapie 4, w etapie 5 nie powtarzano                                                                                                                                                  |
| Asystent z prawdziwym modelem                             | Nie wykonano: wymaga klucza i zgody na koszt. Sprawdzony tylko tryb demo i atrapa API                                                                                                           |
| Strona błędu i przycisk „Wczytaj ponownie”                | Nie wykonano                                                                                                                                                                                    |
| Lighthouse 13.8, 9 podstron, lokalnie, po jednym pomiarze | Telefon: wydajność 95–100, reszta 100. Komputer: 100 wszędzie                                                                                                                                   |
| Wdrożenie na Vercel                                       | Nie wykonano                                                                                                                                                                                    |

## Znane problemy

- **Duże zdjęcia otwierające** są lekko nieostre na telefonach i tabletach o wysokiej rozdzielczości. Pliki mają ok. 2048 px, nowe wymagają płatnego generowania i zgody.
- **P13:** filtr telefonów usuwa z opisów też inne ciągi 9–15 cyfr. Świadomy kompromis.
- **P14:** jakość tekstów prawdziwego modelu jest nieznana. Próba wymaga klucza w `.env.local` i zgody użytkownika, koszt to najwyżej ok. 10 centów za wywołanie.
- Bez `NEXT_PUBLIC_SITE_URL` mapa strony i adresy kanoniczne wskazują `http://localhost:3000`. Ustaw zmienną przed wdrożeniem.
- Pełna lista, także zamkniętych problemów: koniec `TASKS.md`.
