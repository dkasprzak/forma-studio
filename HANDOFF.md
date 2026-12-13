# Stan projektu

Ostatnia aktualizacja: 13.12.2026, PK1 zaakceptowany.

## W skrócie

Etap 1 (design system i strona główna) jest ukończony, użytkownik zaakceptował **PK1** 13.12.2026. Etap 2 jest zaczęty: katalog i strony realizacji działają, pozostałych podstron nie ma.

## Następne zadanie

**Zadanie 2.1 i 2.2: wyrównanie siatki i kontrola wizualna.** Kod jest gotowy i sprawdzony funkcjonalnie, ale nikt nie obejrzał jeszcze tych stron:

1. Usuń przesunięcia `lg:mt-*` z tablicy `frames` w `src/components/projects/project-grid.tsx` (P10). Wzór: pary 4 + 8 kolumn i podsiatka z `selected-projects.tsx`. Układ musi działać także po przefiltrowaniu, przy nieparzystej liczbie projektów.
2. Uruchom serwer i zrób zrzuty `/projekty` oraz wszystkich sześciu `/projekty/[slug]` na 390 i 1440 px, potem na pozostałych szerokościach.
3. Sprawdź szczególnie: przekroje SVG (dane w `src/data/projects.ts`, pole `drawing`, rysowane „na ślepo”), kadrowanie zdjęć otwierających, rytm galerii, czytelność nagłówka strony nad zdjęciem, układ przy jednym i trzech wynikach filtra.
4. Popraw, oznacz ✅ i przejdź do 2.3 `/studio`.

## Ukończone

- Dokumenty: `PROJECT_PLAN.md`, `DESIGN_SYSTEM.md`, `BRAND_VOICE.md`, `IMAGE_BRIEFS.md`.
- Konfiguracja projektu, tokeny, krój Kurier, logotyp, 28 zdjęć i kadr pionowy do hero.
- Dane: 6 realizacji, 5 usług, 5 etapów procesu. Usługi i etapy mają już pełne opisy potrzebne na `/oferta` i `/proces` (pola `scope`, `result`, `description`, `fromInvestor`, `outcome`).
- Strona główna: hero, wybrane projekty, przekrój, podejście, oferta, proces, kontakt. Menu mobilne i stopka.

## W toku

- **2.1, 2.2:** działają, brak kontroli wizualnej. Siatka `/projekty` do wyrównania (P10).
- **2.9:** `pageMetadata()` i `public/og.jpg` gotowe, brak `sitemap.ts` i `robots.ts`.
- **5.4:** `.env.example` gotowy, brak README.

## Nie istnieje

`/studio`, `/oferta`, `/proces`, `/kontakt`, `/konsultacja`, `/polityka-prywatnosci` (404, choć prowadzą do nich odnośniki), własna strona 404 i błędu, formularz, asystent, testy Playwright, `VISUAL_AUDIT.md`, `README.md`.

## Najważniejsze decyzje

- **Kierunek A, Swiss Editorial**, z motywem linii terenu. Uzasadnienie w `PROJECT_PLAN.md`.
- **Chłodne tło `#EDEFEB`** zamiast kremowego z briefu. Jeden krój: Kurier (licencja GUST w `src/fonts`, pliki przemianowane na `forma-kurier-*` po konwersji do WOFF2).
- **Bez rozjechanych układów.** Użytkownika nie przekonują przesunięcia i schodki. Zasada wyrównania jest w `DESIGN_SYSTEM.md`, sekcja „Siatka i odstępy”. Siatka `/projekty` jeszcze jej nie spełnia (P10).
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

| Sprawdzenie                                      | Wynik                                                                           |
| ------------------------------------------------ | ------------------------------------------------------------------------------- |
| ESLint                                           | Przechodzi                                                                      |
| Typecheck                                        | Przechodzi                                                                      |
| Build produkcyjny                                | Przechodzi, 10 stron statycznych                                                |
| Strona główna na 6 szerokościach                 | Bez poziomego przewijania i błędów konsoli, zrzuty obejrzane                    |
| Sekcje projektów i procesu po zmianie układu     | Krawędzie zdjęć zmierzone, 6 szerokości obejrzanych, bez przewijania w poziomie |
| Menu mobilne z klawiatury                        | Otwiera się, zamyka klawiszem Esc, focus wraca na przycisk                      |
| Oferta: akordeon i zmiana zdjęcia                | Działa                                                                          |
| Filtr projektów                                  | 5 filtrów działa, kategoria zapisuje się w adresie                              |
| Galeria na 6 stronach realizacji                 | Enter, strzałki i Esc działają, focus wraca na zdjęcie                          |
| Strony realizacji: 375, 768, 1024, 1440, 1920 px | Bez poziomego przewijania                                                       |
| Kontrasty palety                                 | Policzone, wszystkie pary tekstowe co najmniej 4,9:1                            |
| Testy automatyczne w repozytorium, Lighthouse    | Nie wykonano                                                                    |

Sprawdzenia w przeglądarce zrobiły jednorazowe skrypty. Trzeba je odtworzyć jako testy w zadaniu 3.5.

## Znane problemy

- Pełna lista, także zamkniętych problemów: koniec `TASKS.md`.
