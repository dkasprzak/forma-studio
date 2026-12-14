# Zadania projektu FORMA Studio

Nadrzędna specyfikacja: `PROJECT_SPEC.md` (numery w kolumnie „Spec.” odsyłają do jej punktów). Ten plik aktualizujemy po każdym zadaniu. Bieżący stan i następny krok: `HANDOFF.md`.

**Statusy** (ostatnia weryfikacja w kodzie: 14.12.2026): ✅ gotowe i sprawdzone · 🟡 w toku · ⬜ do zrobienia · ⏸ czeka na akceptację

## Punkty kontrolne

| Punkt | Warunek                                 | Status |
| ----- | --------------------------------------- | ------ |
| PK1   | Design system i strona główna           | ✅     |
| PK2   | Wszystkie podstrony                     | ✅     |
| PK3   | Formularz konsultacji i asystent AI     | ✅     |
| PK4   | Audyt wizualny i dwie iteracje poprawek | ✅     |

Poza tymi punktami praca się nie zatrzymuje. Przy każdym punkcie: co zrobiono, użyte skille, zrzuty, problemy, następny etap.

## Etap 1. Fundament i strona główna → PK1

| ID   | Zadanie                                                      | Spec.  | Zależy od | Skill / narzędzie        | Kryterium akceptacji                                      | Status |
| ---- | ------------------------------------------------------------ | ------ | --------- | ------------------------ | --------------------------------------------------------- | ------ |
| 1.1  | Analiza katalogu i skilli                                    | 2, 4   | –         | –                        | Znane dostępne narzędzia i braki                          | ✅     |
| 1.2  | Trzy kierunki, wybór, `PROJECT_PLAN.md`                      | 4, 5   | 1.1       | Frontend Design          | Wybór uzasadniony                                         | ✅     |
| 1.3  | `DESIGN_SYSTEM.md` i tokeny w `globals.css`                  | 6, 7   | 1.2       | UI UX Pro Max            | Kolor, typografia, siatka, stany i ruch opisane i użyte   | ✅     |
| 1.4  | `BRAND_VOICE.md`                                             | 8      | 1.2       | Miodkuj (zasady)         | Ton, terminologia, CTA, zwroty zakazane                   | ✅     |
| 1.5  | Fotografie: 28 kadrów, WebP                                  | 14     | 1.2       | Higgsfield `gpt_image_2` | Każda realizacja ma spójny zestaw                         | ✅     |
| 1.6  | `IMAGE_BRIEFS.md`                                            | 4, 14  | 1.5       | –                        | Plik, proporcje, światło, materiały, prompt każdego kadru | ✅     |
| 1.7  | Konfiguracja: Next.js, TS strict, Tailwind, ESLint, pnpm     | 9      | 1.1       | Context7                 | `typecheck` przechodzi                                    | ✅     |
| 1.8  | Krój Kurier, logotyp FORMA                                   | 6      | 1.3       | –                        | Polskie znaki, licencja w repozytorium                    | ✅     |
| 1.9  | Dane: realizacje, usługi, etapy                              | 12, 20 | 1.4       | –                        | Typowane, oddzielone od widoków                           | ✅     |
| 1.10 | Nagłówek, menu mobilne, stopka                               | 11     | 1.3, 1.8  | Frontend Design          | Klawiatura działa, oznaczenie projektu koncepcyjnego      | ✅     |
| 1.11 | Strona główna: 7 sekcji                                      | 11     | 1.9, 1.10 | Frontend Design          | Komplet sekcji, układy się nie powtarzają                 | ✅     |
| 1.12 | Kontrola strony głównej na 6 szerokościach                   | 18, 21 | 1.11      | Playwright               | Brak poziomego przewijania, zrzuty obejrzane              | ✅     |
| 1.13 | Wyrównanie sekcji projektów i procesu po uwagach użytkownika | 11, 18 | 1.12      | Frontend Design          | Wspólne krawędzie na 6 szerokościach, zrzuty obejrzane    | ✅     |

## Etap 2. Podstrony → PK2

| ID   | Zadanie                                               | Spec.  | Zależy od | Skill / narzędzie | Kryterium akceptacji                              | Status |
| ---- | ----------------------------------------------------- | ------ | --------- | ----------------- | ------------------------------------------------- | ------ |
| 2.1  | `/projekty` z filtrem w adresie                       | 12     | 1.9       | Frontend Design   | Pięć filtrów działa, stan w URL, animacja przejść | ✅     |
| 2.2  | `/projekty/[slug]`, przekrój, galeria z powiększeniem | 13     | 1.9       | Frontend Design   | Sześć stron, galeria z klawiatury, powrót focusu  | ✅     |
| 2.3  | `/studio`                                             | 10     | 1.3       | Frontend Design   | Bez zmyślonych osiągnięć i osób                   | ✅     |
| 2.4  | `/oferta`                                             | 10, 11 | 1.9       | –                 | Pięć usług, kotwice ze strony głównej działają    | ✅     |
| 2.5  | `/proces`                                             | 10, 11 | 1.9       | –                 | Pięć etapów: praca, wkład inwestora, efekt        | ✅     |
| 2.6  | `/kontakt`                                            | 10     | 1.3       | –                 | Dane oznaczone jako demonstracyjne                | ✅     |
| 2.7  | `/polityka-prywatnosci`                               | 10     | 3.1       | Miodkuj           | Opis zgodny z działaniem formularza i asystenta   | ✅     |
| 2.8  | 404 i strona błędu                                    | 20     | 1.3       | –                 | Jest droga powrotu                                | ✅     |
| 2.9  | Metadane, Open Graph, sitemap, robots                 | 19     | 2.1–2.7   | –                 | Każda podstrona ma własne metadane                | ✅     |
| 2.10 | Kontrola podstron i odnośników                        | 18, 24 | 2.1–2.9   | Playwright        | Zero martwych linków, zero przewijania w poziomie | ✅     |

## Etap 3. Funkcjonalności → PK3

| ID  | Zadanie                                              | Spec. | Zależy od | Skill / narzędzie | Kryterium akceptacji                                                        | Status |
| --- | ---------------------------------------------------- | ----- | --------- | ----------------- | --------------------------------------------------------------------------- | ------ |
| 3.1 | Schemat Zod i stan formularza                        | 15    | 1.7       | Context7          | Walidacja każdego kroku, odpowiedzi przetrwają odświeżenie (bez kontaktu)   | ✅     |
| 3.2 | Formularz w pięciu krokach, podsumowanie, kopiowanie | 15    | 3.1       | Frontend Design   | Postęp, edycja kroków, klawiatura, błędy przy polach, brak udawanej wysyłki | ✅     |
| 3.3 | `POST /api/asystent`: Claude i tryb demonstracyjny   | 16    | 3.1       | claude-api        | Klucz na serwerze, limity, walidacja, bez danych kontaktowych               | ✅     |
| 3.4 | Interfejs Asystenta inwestora                        | 16    | 3.2, 3.3  | Frontend Design   | Ładowanie, błąd, wyraźne oznaczenie trybu demonstracyjnego                  | ✅     |
| 3.5 | Testy Playwright                                     | 24    | 2.10, 3.4 | Playwright        | Nawigacja, menu, filtr, galeria, formularz, walidacja, asystent, klawiatura | ✅     |

## Etap 4. Audyt wizualny → PK4

| ID  | Zadanie                                                             | Spec.  | Zależy od | Skill / narzędzie | Kryterium akceptacji                                                    | Status |
| --- | ------------------------------------------------------------------- | ------ | --------- | ----------------- | ----------------------------------------------------------------------- | ------ |
| 4.1 | Zrzuty i `VISUAL_AUDIT.md`                                          | 21     | PK3       | Playwright        | Ocena na podstawie obrazu, nie kodu                                     | ✅     |
| 4.2 | Iteracja poprawek 1 i nowe zrzuty                                   | 22     | 4.1       | Impeccable        | Porównanie przed i po                                                   | ✅     |
| 4.3 | Iteracja poprawek 2 i nowe zrzuty                                   | 22     | 4.2       | Impeccable        | Porównanie przed i po, funkcje bez zmian                                | ✅     |
| 4.4 | Ikona menu mobilnego po uwadze użytkownika, „Konsultacja” obok menu | 11, 18 | 4.3       | Playwright        | Cele 48 px, klawiatura i nazwy dla czytników działają, zrzuty obejrzane | ✅     |

## Etap 5. Zamknięcie

| ID  | Zadanie                              | Spec. | Zależy od | Skill / narzędzie | Kryterium akceptacji                                                                     | Status |
| --- | ------------------------------------ | ----- | --------- | ----------------- | ---------------------------------------------------------------------------------------- | ------ |
| 5.1 | Końcowa redakcja wszystkich tekstów  | 23    | PK4       | Miodkuj           | Także błędy, metadane, tryb demonstracyjny i twarde spacje po pojedynczych literach (A9) | ✅     |
| 5.2 | ESLint, typecheck, Playwright, build | 24    | 5.1       | –                 | Wszystko przechodzi                                                                      | ✅     |
| 5.3 | Lighthouse                           | 19    | 5.2       | Lighthouse        | Wyniki zmierzone; cel 90 / 95 / 95 / 95                                                  | ✅     |
| 5.4 | `README.md`, `.env.example`          | 25    | 5.3       | –                 | Komplet punktów ze specyfikacji                                                          | ✅     |
| 5.5 | Podsumowanie końcowe                 | 28    | 5.4       | –                 | Tylko fakty potwierdzone testami                                                         | ✅     |

## Ustalenia, które obowiązują dalej

- **Motyw:** linia terenu, tylko w czterech miejscach (hero, przekrój na stronie głównej, przekroje realizacji, zakończenie strony) i w logotypie.
- **Budżet zdjęć:** zgoda na 16 kredytów Higgsfield, wydano 14,5. Bez dopłat i bez kolejnych generacji ponad limit.
- **Dane fikcyjne:** domena `.example`, bez telefonu, bez osób, nagród, opinii i statystyk.
- **Asystent:** domyślny model `claude-opus-5-5`, zmieniany przez `ANTHROPIC_MODEL`.
- **Dane kontaktowe** z formularza nie trafiają do `sessionStorage` ani do modelu.
- **Wdrożenie i operacje płatne:** tylko po wyraźnej zgodzie.

## Wykryte problemy

| Nr  | Problem                                                                                             | Stan                                                                                                                                                                             |
| --- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | Hero: korona drzewa pod pozycją „Kontakt”                                                           | Zamknięte, sprawdzone na zrzutach                                                                                                                                                |
| P2  | Hero: linia terenu rysowała się jako przerywana                                                     | Zamknięte, sprawdzone na zrzutach                                                                                                                                                |
| P3  | Hero na telefonie: nagłówek wchodził na drzewa                                                      | Zamknięte, sprawdzone na zrzutach                                                                                                                                                |
| P4  | Przekrój: podpisy „Rezydencja” i „Pawilon” wchodziły w ciemny grunt                                 | Zamknięte, sprawdzone na zrzutach                                                                                                                                                |
| P5  | Katalog nie jest repozytorium Git, więc nie ma commitów                                             | Zamknięte, repozytorium założone 13.12.2026                                                                                                                                      |
| P6  | Brak osobnego Playwright CLI                                                                        | Zastąpione przez `@playwright/test`                                                                                                                                              |
| P7  | Zdjęcie hero wywoływało poziome przewijanie od 768 px                                               | Zamknięte, pomiar na 6 szerokościach                                                                                                                                             |
| P8  | Na 375 px nagłówek hero wchodził na dom, na 1024 px podpisy przekroju na tekst                      | Zamknięte, sprawdzone na zrzutach                                                                                                                                                |
| P10 | `/projekty`: siatka miała przesunięcia w pionie, które użytkownik odrzucił na stronie głównej       | Zamknięte, krawędzie zmierzone dla wszystkich filtrów                                                                                                                            |
| P9  | Sześć podstron zwracało 404                                                                         | Zamknięte, 14 adresów odpowiada kodem 200                                                                                                                                        |
| P11 | Galerie realizacji: samotne zdjęcia i nierówne krawędzie                                            | Zamknięte, detale przeniesione do sekcji „Materiały”, reszta w pełnych rzędach                                                                                                   |
| P12 | Odnośniki w stopce i część odnośników tekstowych mają mniej niż 48 px wysokości                     | Zamknięte: wszystkie mają min. 48 px, zmierzone na 6 szerokościach                                                                                                               |
| P13 | Filtr telefonów w opisach usuwa też inne ciągi 9–15 cyfr, na przykład datę zapisaną tuż obok liczby | Świadomy kompromis na rzecz prywatności                                                                                                                                          |
| P14 | Asystent z prawdziwym modelem nie był uruchamiany, tylko z lokalną atrapą API                       | Zamknięte decyzją użytkownika (14.12.2026): zostaje tryb demo, bez klucza API                                                                                                    |
| P15 | Wejście do formularza i asystenta było trudne do znalezienia (uwaga użytkownika)                    | Zamknięte: przycisk „Konsultacja” w nagłówku, asystent dostępny po trzech krokach bez danych kontaktowych, zapowiedziany na początku formularza, w sekcji kontaktowej i w stopce |
| P16 | Twarda spacja w kroju Kurier była o połowę szersza od zwykłej                                       | Zamknięte: poprawione pliki WOFF2, szerokość pilnowana testem                                                                                                                    |
| P17 | Brak ikony strony, błąd 404 w konsoli                                                               | Zamknięte: `src/app/icon.svg`                                                                                                                                                    |
