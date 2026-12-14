# System projektowy

Kierunek: Swiss Editorial z jednym motywem przewodnim, linią terenu (zob. `PROJECT_PLAN.md`). Tokeny są w `src/app/globals.css` w bloku `@theme`.

## Kolor

Paleta wychodzi z materiałów na zdjęciach: mgły nad halą, wapienia, łupka i świerku. Odeszliśmy od kremowego tła z briefu, bo przy chłodnych zdjęciach żółkło.

| Token    | Hex       | Użycie                                           | Kontrast do mgły |
| -------- | --------- | ------------------------------------------------ | ---------------- |
| `mgla`   | `#EDEFEB` | Tło strony, tekst na ziemi                       | –                |
| `wapien` | `#DDE1DA` | Tło pól, plansze pod zdjęciami                   | –                |
| `linia`  | `#BFC5BC` | Linie podziału                                   | dekoracyjnie     |
| `lupek`  | `#56605A` | Tekst drugorzędny, obramowania pól               | 5,6:1            |
| `mech`   | `#4A5941` | Jedyny akcent: zaznaczenie, focus, aktywny filtr | 6,5:1            |
| `ziemia` | `#1E2421` | Tekst, grunt, stopka                             | 13,7:1           |
| `porost` | `#A9B3A8` | Tekst drugorzędny na ziemi                       | 7,3:1 do ziemi   |
| `cegla`  | `#8C2F1E` | Wyłącznie błędy formularza                       | 7,1:1            |

## Typografia

Jeden krój: **Kurier**. Zaprojektowała go Małgorzata Budyta w Warszawie w latach 70., a wersję cyfrową przygotował Janusz M. Nowacki. Ma wcięcia farbowe i własny rysunek „y”, „g” i „ą”, więc jest rozpoznawalny bez ozdobników. Dwie odmiany: Regular (400) i Medium (500).

| Klasa          | Rozmiar (375 → 1440+) | Interlinia | Użycie                     |
| -------------- | --------------------- | ---------- | -------------------------- |
| `type-display` | 46 → 124 px           | 0,94       | H1 strony głównej          |
| `type-title`   | 40 → 96 px            | 0,98       | H1 podstron                |
| `type-section` | 32 → 60 px            | 1,04       | H2                         |
| `type-item`    | 24 → 34 px            | 1,15       | H3, nazwy realizacji       |
| `type-lead`    | 20 → 25 px            | 1,4        | Wprowadzenia               |
| `type-body`    | 17 → 18 px            | 1,6        | Tekst ciągły, maks. 65 zn. |
| `type-note`    | 15 px                 | 1,45       | Podpisy, dane              |

Zasady: zdania zaczynamy wielką literą, bez wersalików w etykietach. Nagłówek nie ma nadtytułu. Cyfry tabelaryczne w danych i na przekroju.

## Siatka i odstępy

- 12 kolumn od 1024 px, 6 od 768 px, 4 poniżej. Odstęp 24 px (16 px na telefonie).
- Margines strony: `clamp(20px, 4.5vw, 88px)`. Szerokość treści do 1760 px, zdjęcia otwierające na pełną szerokość.
- Skala odstępów: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192 px. Odstęp między sekcjami: `clamp(96px, 13vw, 208px)`.
- Asymetria wynika z szerokości elementów, nie z przesunięć. Zdjęcia w rzędzie mają wspólną górę i dół, rząd wypełnia całą szerokość treści, a lista trzyma jedną lewą krawędź. Para 4 + 8 kolumn (3:4 i 3:2) daje równą wysokość. Na telefonie wszystkie zdjęcia mają tę samą szerokość.
- Breakpointy: 640, 768, 1024, 1440, 1920 px. Widoki kontrolne: 375, 390, 768, 1024, 1440, 1920.

## Fotografie

- Proporcje: 16:9 (otwarcie), 3:2 (wnętrze, kontekst), 3:4 (detal, pion). Na telefonie otwarcia są kadrowane do 4:5.
- Każde zdjęcie ma `sizes`, zarezerwowane proporcje i `object-position` dobrany do treści. Poziome zdjęcie w pionowej ramce liczy `sizes` przez `coverWidth()`, inaczej będzie nieostre.
- Bez filtrów, nakładek i zaokrągleń. Podpis pod zdjęciem, nie na nim.

## Komponenty

- **Przycisk główny:** prostokąt w kolorze ziemi, wysokość 52 px, promień 0. Hover: kolor `mech`.
- **Odnośnik tekstowy:** podkreślenie 1 px w odległości 5 px. Hover: podkreślenie 2 px. Bez strzałek.
- **Pole formularza:** etykieta nad polem, tło `wapien`, dolna krawędź 1,5 px `lupek`. Focus: krawędź i obrys `mech`. Błąd: krawędź `cegla` i komunikat pod polem.
- **Wybór (radio, checkbox):** wiersz na całą szerokość, minimum 48 px. Znacznik okrągły przy jednej odpowiedzi, kwadratowy przy wielu.
- **Focus:** obrys 2 px, odstęp 3 px, zawsze widoczny.

## Ruch

| Co                            | Czas         | Technika                         |
| ----------------------------- | ------------ | -------------------------------- |
| Rysowanie linii terenu w hero | 1400 ms, raz | CSS `stroke-dashoffset`          |
| Odsłanianie zdjęć             | przewijanie  | CSS `animation-timeline: view()` |
| Menu, filtr, krok formularza  | 200–350 ms   | Motion                           |
| Zmiana zdjęcia w ofercie      | 350 ms       | CSS opacity                      |
| Hover zdjęcia realizacji      | 700 ms       | CSS scale 1.025                  |

Krzywa: `cubic-bezier(0.22, 0.7, 0.2, 1)`. Treść jest widoczna bez JavaScriptu. Przy `prefers-reduced-motion` animacje są wyłączone.

## Wkład UI UX Pro Max

Przyjęte: ton editorialowy, duże odstępy, subtelny ruch, lista kontrolna dostępności. Odrzucone: czarne tło i para Archivo / Space Grotesk, bo nie pasują do marki i są zbyt typowe.
