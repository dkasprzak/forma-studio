# Stan projektu

Ostatnia aktualizacja: 13.12.2026, etap 3 ukończony, PK3 czeka na akceptację.

## W skrócie

Etapy 1–3 są ukończone. Użytkownik zaakceptował **PK1** i **PK2**. **PK3 (formularz i asystent) przedstawiono, ale użytkownik nie potwierdził go wprost.** Formularz mu się podoba, a jego uwagę o trudnym wejściu do formularza i asystenta uwzględniono. Następny jest etap 4: audyt wizualny, aż do PK4.

## Następne zadanie

**Najpierw zapytaj o akceptację PK3.** Potem **zadanie 4.1: zrzuty i `VISUAL_AUDIT.md`** (specyfikacja, punkt 21).

1. Uruchom serwer i zrób komplet zrzutów: `node scripts/screenshots.mjs audyt-1`. Skrypt pokazuje tylko pierwszy krok `/konsultacja`. Dalsze kroki są na zrzutach w `artifacts/screenshots/pk3` (katalog poza repozytorium).
2. Oceń widoki na podstawie obrazu i zapisz wnioski w `VISUAL_AUDIT.md`.
3. Sprawdź P12 (odnośniki niższe niż 48 px).
4. Przejdź do 4.2 ze skillem `impeccable`.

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
- Testy Playwright w `tests/`. `corepack pnpm test` najpierw buduje stronę.

## W toku

- **5.4:** `.env.example` gotowy, brak README.

## Nie istnieje

`VISUAL_AUDIT.md`, `README.md`.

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

### Formularz i asystent

- **Lista kroków jest formularzem.** Otwarty wiersz ma pola, wypełnione mają „Zmień”, a w kroku 5 cała lista staje się podsumowaniem.
- **Asystent jest przed krokiem „Kontakt”**, w wierszu bez numeru. Decyzja użytkownika: nie trzeba podawać danych, żeby dostać brief. Edycja kroków 1–3 zamyka asystenta, więc wynik zawsze pasuje do odpowiedzi.
- **Przycisk „Konsultacja” w nagłówku** na każdej szerokości. Pięć pozycji menu ze specyfikacji zostało bez zmian.
- Odpowiedzi są w `sessionStorage`, dane kontaktowe tylko w pamięci karty. Po odświeżeniu formularz wraca najdalej do kroku 4. Formularz niczego nie wysyła i mówi o tym.
- Błędy pól pojawiają się po „Dalej” i znikają podczas poprawiania. Na podsumowanie wchodzi się tylko przez walidację wszystkich kroków.
- Asystent: bez klucza działa tryb `demo` według stałych reguł. Z kluczem `claude-opus-5-5`, `effort: low`, `max_tokens` 4000, bez ponawiania, limit czasu 50 s. Po odmowie modelu API ponawia zapytanie na modelu zastępczym (`fallbacks: 'default'`).
- Limity: 5 zapytań na 10 minut z adresu IP i `ASSISTANT_DAILY_LIMIT` (domyślnie 50) wywołań modelu dziennie, potem tryb demo. Są w pamięci, osobno dla każdej instancji serwera. Zapisz to w README jako ograniczenie.
- Prompt injection: odpowiedzi idą jako JSON oznaczony jako dane, ze znakiem `<` zamienionym na kod. E-maile i telefony są usuwane z opisów, wynik jest zwykłym tekstem.
- Testy uruchamiają dwie kopie strony: bez klucza i z lokalną atrapą API (`tests/fake-claude-api.mjs`). Nadpisują zmienne `ANTHROPIC_*`, więc nie użyją prawdziwego klucza.

## Wyniki testów (13.12.2026)

| Sprawdzenie                                  | Wynik                                                                                 |
| -------------------------------------------- | ------------------------------------------------------------------------------------- |
| ESLint, typecheck, build produkcyjny         | Przechodzą                                                                            |
| Testy Playwright                             | 51 przeszło, 18 pominiętych celowo (dotyczą tylko komputera albo tylko telefonu)      |
| 14 adresów na 6 szerokościach                | W testach: kod 200, bez poziomego przewijania i błędów konsoli                        |
| Odnośniki, menu, filtr, galeria, 404         | W testach, przechodzą                                                                 |
| Formularz i asystent na 6 szerokościach      | Bez poziomego przewijania, przyciski i pola min. 48 px, zrzuty obejrzane wybiórczo    |
| Asystent z prawdziwym modelem                | Nie wykonano: wymaga klucza i zgody na koszt. Sprawdzony tylko tryb demo i atrapa API |
| Przycisk „Wczytaj ponownie” na stronie błędu | Nie wykonano                                                                          |
| Lighthouse                                   | Nie wykonano, zadanie 5.3                                                             |

## Znane problemy

- **P12:** odnośniki w stopce i część odnośników tekstowych mają mniej niż 48 px wysokości. Do sprawdzenia w 4.1.
- **P13:** filtr telefonów usuwa z opisów też inne ciągi 9–15 cyfr. Świadomy kompromis.
- **P14:** jakość tekstów prawdziwego modelu jest nieznana. Próba wymaga klucza w `.env.local` i zgody użytkownika, koszt to najwyżej ok. 10 centów za wywołanie.
- „Wyczyść odpowiedzi” w podsumowaniu działa od razu, bez potwierdzenia. Do oceny w audycie.
- `CLAUDE.md` nadal podaje, że testy „powstaną w zadaniu 3.5”. Plik zmienia użytkownik.
- Bez `NEXT_PUBLIC_SITE_URL` mapa strony i adresy kanoniczne wskazują `http://localhost:3000`. Ustaw zmienną przed wdrożeniem.
- Niezapisane zmiany użytkownika sprzed sesji: `CLAUDE.md` i `.claude/settings.json`. Nie weszły do commita.
- Pełna lista, także zamkniętych problemów: koniec `TASKS.md`.
