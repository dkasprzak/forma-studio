# FORMA Studio

Wielostronicowa witryna fikcyjnej polskiej pracowni architektonicznej. Projekt do portfolio developera: ma dowodzić jakości projektu, kodu, formularzy i rozsądnego użycia AI. Marka nie istnieje i strona musi to mówić wprost.

Workflow sesji, zasady Git, skilli i ogólne standardy jakości są w `../CLAUDE.md`. Tutaj jest tylko to, co dotyczy tego projektu.

## Dokumenty

| Plik               | Kiedy czytać                                                                                                          |
| ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| `PROJECT_SPEC.md`  | Nadrzędna specyfikacja (28 punktów, treść użytkownika, nie edytuj). Czytaj punkty z kolumny „Spec.” bieżącego zadania |
| `DESIGN_SYSTEM.md` | Przed pracą nad wyglądem                                                                                              |
| `BRAND_VOICE.md`   | Przed pisaniem tekstów                                                                                                |
| `PROJECT_PLAN.md`  | Kierunek artystyczny, motyw, struktura stron                                                                          |
| `IMAGE_BRIEFS.md`  | Przy pracy ze zdjęciami                                                                                               |

## Punkty kontrolne

Pracuj bez przerw do PK1–PK4 z `TASKS.md`, drobne decyzje podejmuj samodzielnie. W punkcie kontrolnym przedstaw: co zrobiono, użyte skille, zrzuty, problemy, następny etap.

## Polecenia

`pnpm` nie jest zainstalowany globalnie. Używaj `corepack pnpm …`.

```bash
corepack pnpm install
corepack pnpm dev -p 3210        # serwer deweloperski (w tle)
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm build
corepack pnpm format
corepack pnpm test               # testy Playwright, powstaną w zadaniu 3.5
```

Zrzuty: `node scripts/screenshots.mjs <etykieta> [ścieżki] [szerokości]`, wynik w `artifacts/screenshots/<etykieta>`. W Git Bash poprzedź je `BASE_URL=http://localhost:3210 MSYS_NO_PATHCONV=1`, bo inaczej `/` zmieni się w ścieżkę Windows. Nie eksportuj tej zmiennej na stałe: psuje `corepack`.

Długie pliki zapisuj po kilka na raz. Jedno polecenie powłoki powyżej ok. 30 KB nie przejdzie.

## Stack i architektura

Next.js 16 (App Router), React 19, TypeScript 5 strict z `noUncheckedIndexedAccess`, Tailwind 4, Motion, React Hook Form, Zod 4, `@anthropic-ai/sdk`, Playwright. Cel: Vercel. Przed użyciem API biblioteki sprawdź dokumentację (Context7), bo wersje są nowsze niż typowe przykłady.

- `src/app` strony · `src/components/{ui,layout,sections,projects,forms,ai}` · `src/data` treści · `src/lib` logika · `src/types` typy.
- Server Components domyślnie. `'use client'` tylko tam, gdzie jest interakcja.
- Treści i dane trzymaj w `src/data`. Metadane strony buduj przez `pageMetadata()`.
- Używaj istniejących elementów: `Photograph`, `PageIntro`, `ButtonLink`, `ContactGround`, klasy `shell`, `grid-forma`, `type-*`, `link-line`, `section-gap`.
- Kolory wyłącznie z tokenów (domyślna paleta Tailwind jest wyłączona).
- Motion przez `LazyMotion` i `motion/react-m`. Odsłanianie zdjęć robi CSS (`photo-reveal`).
- Bez martwego kodu i abstrakcji na zapas.

## Jakość

- Szerokości kontrolne: 375, 390, 768, 1024, 1440, 1920 px.
- Cele dotykowe min. 48 px.
- Cel Lighthouse: 90 / 95 / 95 / 95.

## Bez AI slopu

**Wygląd:** bez gradientów, szkła, zaokrąglonych kart, kapsułek, bento, trzech identycznych kart w rzędzie, ikon przy nagłówkach, nadtytułów wersalikami, strzałek w przyciskach i kropek „A · B”. Dwie sąsiednie sekcje nie mogą mieć tego samego układu. Motyw linii terenu jest zarezerwowany dla miejsc wymienionych w `PROJECT_PLAN.md`.

**Język:** konkret zamiast przymiotników, zwrot na „ty”, bez haseł, pytań retorycznych i myślnika jako łącznika. Zwroty zakazane: `PROJECT_SPEC.md` pkt 8 i `BRAND_VOICE.md`. Zdanie, które pasuje do dowolnej firmy, usuń.

**Fikcja:** bez zmyślonych osób, nagród, opinii, statystyk firmy i telefonów. Adresy w domenie `.example`.

## Skille

| Skill                         | Do czego                                                |
| ----------------------------- | ------------------------------------------------------- |
| `frontend-design`             | Układ nowych podstron i interfejsu formularza           |
| `ui-ux-pro-max:ui-ux-pro-max` | Punktowo: UX formularzy, dostępność. System już powstał |
| `claude-api`                  | Zadanie 3.3, przed napisaniem integracji                |
| `impeccable`                  | Etap 4, po implementacji                                |
| `miodkuj`                     | Teksty podstron i pełna redakcja w etapie 5             |

Playwright działa przez `@playwright/test`, osobnego CLI nie ma.

## Koszty

Budżet Higgsfield jest praktycznie wykorzystany. Generowanie zdjęć i wywołania płatnego API tylko za zgodą użytkownika.
