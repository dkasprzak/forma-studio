# Plan projektu FORMA Studio

## Cel

Wielostronicowa witryna fikcyjnej pracowni architektonicznej do portfolio developera. Ma pokazać projektowanie, front-end, formularze i rozsądne użycie AI. FORMA Studio nie istnieje i strona mówi o tym wprost.

## Stan wyjściowy

- Katalog był pusty. Nie było katalogu `references`.
- Dostępne skille: UI UX Pro Max, Frontend Design, Miodkuj, Impeccable.
- Nie ma osobnego polecenia Playwright CLI. Testy i zrzuty wykonuje `@playwright/test` zainstalowany w projekcie.

## Trzy kierunki artystyczne

| Kierunek                    | Co daje                                                          | Ryzyko                                                         |
| --------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------- |
| A. Swiss Editorial          | Precyzyjna siatka, asymetria, praca typografią i dużą fotografią | Łatwo skończyć na układzie gazetowym z samymi cienkimi liniami |
| B. Architectural Minimalism | Spokój, dużo światła, miejsce na materiał                        | Kremowe tło i szeryfy wyglądają dziś jak domyślny szablon      |
| C. Contemporary Brutalism   | Siła, rozpoznawalność                                            | Za głośny dla marki, która ma być spokojna                     |

**Wybór: A, Swiss Editorial.** Najlepiej porządkuje treść i oddaje pierwszeństwo zdjęciom. Z B bierzemy spokojne tempo, z C jeden mocny element: ciemną bryłę ziemi.

## Pomysł przewodni: linia terenu

Najgrubsza linia na przekroju architektonicznym to linia terenu. Dla pracowni, która zaczyna od miejsca, jest to naturalny znak. Używamy jej w czterech miejscach i nigdzie więcej:

1. **Hero.** Fotografia jest ucięta wzdłuż stoku. Nagłówek stoi na niebie, informacje są „w ziemi”.
2. **Przekrój na stronie głównej.** Sześć realizacji ustawionych na wysokości n.p.m., od Krakowa po Podhale.
3. **Podstrona realizacji.** Każdy budynek ma własny, uproszczony przekrój z rzędną.
4. **Zakończenie strony.** Ciemny grunt z kontaktem i stopką.

Ten sam zabieg jest w logotypie: litery mają wspólną górną krawędź, a ich podstawy schodzą po stoku.

## Struktura

| Adres                   | Zawartość                                                             |
| ----------------------- | --------------------------------------------------------------------- |
| `/`                     | Hero, cztery realizacje, przekrój, podejście, oferta, proces, kontakt |
| `/projekty`             | Sześć realizacji, filtr kategorii zapisany w adresie                  |
| `/projekty/[slug]`      | Publikacja o budynku: dane, założenia, przekrój, materiały, galeria   |
| `/studio`               | Sposób pracy pracowni                                                 |
| `/oferta`               | Pięć usług, zakres i efekt                                            |
| `/proces`               | Pięć etapów: co robimy, co wnosi inwestor, co dostaje                 |
| `/kontakt`              | Dane demonstracyjne i przejście do formularza                         |
| `/konsultacja`          | Formularz w pięciu krokach i Asystent inwestora                       |
| `/polityka-prywatnosci` | Co dzieje się z danymi w wersji demonstracyjnej                       |

## Decyzje techniczne

- Server Components domyślnie. Po stronie klienta działają tylko: menu, filtr, oferta ze zmianą zdjęcia, galeria i formularz.
- Dane realizacji, usług i etapów są w `src/data`, oddzielone od widoków.
- Odsłanianie zdjęć robi CSS (`animation-timeline: view()`), bez JavaScriptu. Motion obsługuje menu, filtr, formularz i powiększenie zdjęć.
- Asystent: jeden endpoint `POST /api/asystent`. Bez klucza API działa deterministyczny tryb demonstracyjny.
- TypeScript 5 i ESLint 9 zamiast najnowszych wydań, ze względu na zgodność z `eslint-config-next`.

## Kolejność prac

Dokumenty → zdjęcia → fundament (tokeny, font, logotyp) → strona główna → podstrony → formularz → asystent → testy i zrzuty → audyt Impeccable i dwie iteracje → końcowa redakcja → Lighthouse, build, README.
