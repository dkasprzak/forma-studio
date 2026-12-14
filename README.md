# FORMA Studio

Wielostronicowa witryna fikcyjnej polskiej pracowni architektonicznej, przygotowana do portfolio developera. Marka, realizacje i dane kontaktowe są zmyślone, a strona mówi o tym wprost.

Na stronie są:

- katalog sześciu realizacji z filtrem zapisanym w adresie, przekrojami i galerią obsługiwaną z klawiatury,
- podstrony Studio, Oferta, Proces, Kontakt i Polityka prywatności,
- formularz konsultacji w pięciu krokach, z walidacją i podsumowaniem do skopiowania,
- Asystent inwestora, który układa z odpowiedzi brief na rozmowę z architektem.

## Stack

| Obszar      | Narzędzia                                                     |
| ----------- | ------------------------------------------------------------- |
| Aplikacja   | Next.js 16 (App Router), React 19, TypeScript w trybie strict |
| Wygląd      | Tailwind CSS 4 z własnymi tokenami, krój Kurier, Motion       |
| Formularz   | React Hook Form, Zod                                          |
| Asystent    | Claude API (`@anthropic-ai/sdk`)                              |
| Jakość kodu | ESLint, Prettier, Playwright                                  |

Treści leżą w `src/data`, oddzielone od komponentów. Dokumentacja projektu: `PROJECT_PLAN.md` (kierunek artystyczny), `DESIGN_SYSTEM.md`, `BRAND_VOICE.md` i `VISUAL_AUDIT.md`.

## Instalacja i uruchomienie

Potrzebujesz Node.js 20.9 lub nowszego. Pnpm uruchamia się przez Corepack, w wersji zapisanej w `package.json`.

```bash
corepack pnpm install
corepack pnpm dev
```

Strona działa pod adresem http://localhost:3000. Wersja produkcyjna:

```bash
corepack pnpm build
corepack pnpm start
```

## Zmienne środowiskowe

Strona działa bez żadnej z nich. Żeby je ustawić, skopiuj `.env.example` do `.env.local`.

| Zmienna                 | Do czego                                                           | Domyślnie               |
| ----------------------- | ------------------------------------------------------------------ | ----------------------- |
| `NEXT_PUBLIC_SITE_URL`  | Adres witryny w metadanych, mapie strony i Open Graph              | `http://localhost:3000` |
| `ANTHROPIC_API_KEY`     | Klucz Claude API, używany tylko na serwerze. Bez niego działa demo | brak                    |
| `ANTHROPIC_MODEL`       | Model asystenta                                                    | `claude-opus-5-5`       |
| `ASSISTANT_DAILY_LIMIT` | Dzienny limit wywołań modelu na instancję serwera                  | `50`                    |

## Wdrożenie na Vercel

1. Zaimportuj repozytorium w panelu Vercel. Next.js zostanie rozpoznany automatycznie.
2. Ustaw `NEXT_PUBLIC_SITE_URL` na docelowy adres **przed** pierwszym buildem. Adres trafia do plików podczas budowania.
3. Jeśli asystent ma korzystać z modelu, dodaj `ANTHROPIC_API_KEY`. Wywołania są płatne, dlatego ustaw też limit wydatków w konsoli Anthropic.
4. Uruchom wdrożenie.

Projekt nie był jeszcze wdrażany. Endpoint asystenta ma `maxDuration` równe 60 sekund, sprawdź, czy pozwala na to twój plan.

## Asystent inwestora

`POST /api/asystent` przyjmuje odpowiedzi z trzech pierwszych kroków formularza i zwraca brief, listę potrzeb, tematy do rozmowy, dokumenty do przygotowania i kolejne kroki.

### Tryb demonstracyjny

Działa, gdy nie ma klucza API albo wyczerpał się dzienny limit. Tekst powstaje na serwerze według stałych reguł (`src/lib/assistant/demo.ts`), bez modelu AI. Te same odpowiedzi zawsze dają ten sam wynik. Nad wynikiem jest informacja, w którym trybie powstał.

### Tryb z modelem

- Odpowiedzi i wynik są sprawdzane schematami Zod, długość zapytania i odpowiedzi jest ograniczona.
- Dane kontaktowe z kroku czwartego nie są wysyłane. Z pól opisowych serwer usuwa adresy e-mail i numery telefonów.
- Odpowiedzi trafiają do modelu jako dane JSON w osobnym znaczniku, a wynik jest wyświetlany jako zwykły tekst. To podstawowa ochrona przed prompt injection.
- Limity: 5 zapytań na 10 minut z jednego adresu IP i dzienny limit wywołań modelu.
- Błąd modelu nie kasuje odpowiedzi w formularzu.

## Testy

```bash
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm format:check
corepack pnpm exec playwright install chromium   # raz, przed pierwszymi testami
corepack pnpm test                               # build i testy Playwright
```

Testy sprawdzają nawigację, menu mobilne, filtr, galerię, formularz, walidację, obsługę klawiatury, asystenta, odnośniki i brak poziomego przewijania na sześciu szerokościach od 375 do 1920 px. Asystenta z modelem testuje lokalna atrapa API, więc testy nic nie kosztują i nie używają prawdziwego klucza.

Wyniki z 14.12.2026:

- ESLint, typecheck, Prettier i build produkcyjny przechodzą.
- Playwright: 54 testy przeszły, 19 pominięto celowo, bo dotyczą tylko komputera albo tylko telefonu.
- Lighthouse 13.8, lokalny build produkcyjny, dziewięć podstron, po jednym pomiarze:

| Tryb     | Wydajność | Dostępność | Dobre praktyki | SEO |
| -------- | --------- | ---------- | -------------- | --- |
| Telefon  | 95–100    | 100        | 100            | 100 |
| Komputer | 100       | 100        | 100            | 100 |

Nie sprawdzono asystenta z prawdziwym modelem, strony błędu (`error.tsx`) ani działania na Vercel.

### Twarde spacje

Po jednoliterowych słowach („i”, „w”, „z”) w widocznych tekstach stoi twarda spacja, dzięki czemu nie zostają na końcu wiersza. Po zmianie tekstów uruchom:

```bash
node scripts/keep-short-words.mjs
corepack pnpm format
```

Pominięcie tego kroku wykryją testy.

## Fotografie i krój pisma

- **Fotografie:** wszystkie 28 kadrów wygenerowano w Higgsfield modelem `gpt_image_2`. Nie ma tu zdjęć stockowych ani prawdziwych budynków. Opisy i prompty są w `IMAGE_BRIEFS.md`. Wykorzystanie zdjęć poza tym projektem podlega warunkom Higgsfield.
- **Krój Kurier:** projekt Małgorzata Budyta, wersja cyfrowa Janusz M. Nowacki, licencja GUST Font License (`src/fonts/GUST-FONT-LICENSE.txt`). Pliki zmieniono: konwersja do WOFF2, nowa nazwa `FormaKurier` i twarda spacja o szerokości zwykłej.

## Znane ograniczenia

- Formularz niczego nie wysyła. Kończy się podsumowaniem do skopiowania i informuje o tym.
- Limity asystenta są w pamięci, osobno dla każdej instancji serwera. Restart je zeruje. Twardy limit wymagałby wspólnej bazy.
- Jakość tekstów prawdziwego modelu nie została oceniona.
- Filtr telefonów usuwa z opisów także inne ciągi 9–15 cyfr.
- Duże zdjęcia otwierające mają za małą rozdzielczość i są lekko nieostre na ekranach o wysokiej gęstości.
