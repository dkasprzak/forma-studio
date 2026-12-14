# Audyt wizualny

Specyfikacja: `PROJECT_SPEC.md`, punkty 21 i 22. Ocena powstała na podstawie zrzutów, nie kodu.

## Audyt 1 (14.12.2026)

**Materiał:** `artifacts/screenshots/audyt-1` (poza repozytorium), szerokości 375, 390, 768, 1024, 1440 i 1920 px. Strony robi `scripts/screenshots.mjs`, a kroki formularza, menu, galerię i 404 `scripts/screenshots-states.mjs`. Dokładnie obejrzano widoki 390 i 1440 px, a 768, 1024 i 1920 px wybiórczo. Szerokości 375 px dotyczy tylko kontrola hero, menu i galerii.

### Odpowiedzi na pytania ze specyfikacji

| Pytanie                     | Ocena                                                                                       |
| --------------------------- | ------------------------------------------------------------------------------------------- |
| Własny charakter            | Tak. Linia terenu, przekroje i krój Kurier tworzą jeden system                              |
| Projekt indywidualny        | Tak. Hero i przekrój wysokości nie pasowałyby do innej firmy                                |
| Kadrowanie fotografii       | Kadry dobre, ale część zdjęć jest nieostra (A1)                                             |
| Powtarzalność kompozycji    | Umiarkowana. Układy sekcji się różnią, zakończenie strony jest celowo stałe                 |
| Typografia                  | Dobra hierarchia. Psują ją samotne litery na końcach wierszy (A9) i dwa zapisy numerów (A8) |
| Konsekwencja odstępów       | Są wyjątki: A5, A6, A7, A10                                                                 |
| Wygląd typowego produktu AI | Nie. Bez kart, gradientów, ikon i kapsułek                                                  |
| Wersja mobilna              | Układ poprawny, słabsze są formularz (A11) i `/proces` (A12)                                |
| Profesjonalna realizacja    | Tak, po usunięciu problemów o wysokim priorytecie                                           |

### Problemy

| Nr  | Priorytet | Gdzie                       | Problem                                                                                                                                                         | Kierunek poprawki                                  |
| --- | --------- | --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| A1  | Wysoki    | Oferta: `/` i `/oferta`     | Poziome zdjęcia przycięte do pionu są nieostre. `sizes` podaje szerokość pola zamiast szerokości całego kadru. Zmierzone powiększenie: do 1,78 raza             | `sizes` liczone z wysokości pola                   |
| A2  | Wysoki    | Stopka i odnośniki tekstowe | Cele niższe niż 48 px: stopka 39, odnośniki 41–46, „Dom na zboczu” w hero 21 (P12)                                                                              | Większe pole dotyku bez zmiany wyglądu             |
| A3  | Wysoki    | Formularz                   | Pytania jednokrotnego wyboru wyglądają tak samo jak wielokrotnego: kwadratowy znacznik                                                                          | Okrągły znacznik dla jednej odpowiedzi             |
| A4  | Wysoki    | Podsumowanie formularza     | „Wyczyść odpowiedzi” kasuje wszystko od razu, tuż obok kopiowania                                                                                               | Potwierdzenie w miejscu przycisku                  |
| A5  | Średni    | `/`, Oferta od 1024 px      | Aktywny wiersz jest przesunięty o 12 px. Bez najechania wygląda to jak błąd wyrównania                                                                          | Zaznaczenie kolorem, wspólna lewa krawędź          |
| A6  | Średni    | `/studio`, „Próbki”         | Tekst stoi 24 px od zdjęcia, w sąsiedniej sekcji odstęp jest wielokrotnie większy                                                                               | Jedna kolumna przerwy                              |
| A7  | Średni    | `/proces`                   | Pas ze zdjęciem przylega do ostatniego etapu, a pod nim jest duży odstęp                                                                                        | Odstęp sekcji nad pasem                            |
| A8  | Niski     | `/`, `/oferta`, `/proces`   | Usługi mają numery „01”, etapy „1”. Usługi nie mają kolejności, więc numer nic nie mówi                                                                         | Numery tylko przy etapach                          |
| A9  | Średni    | Wszystkie teksty            | Spójniki i przyimki („i”, „z”, „o”, „w”) zostają na końcu wiersza                                                                                               | Twarda spacja po pojedynczych literach             |
| A10 | Średni    | Hero                        | 768 px: nagłówek prawie dotyka menu. 1920 px: podpis „Dom na zboczu” prawie dotyka linii terenu                                                                 | Większy odstęp na obu szerokościach                |
| A11 | Średni    | Formularz na telefonie      | Tytuł kroku jest wcięty za numerem, treść zaczyna się przy krawędzi. „Zmień” nie leży w linii z tytułem. W podsumowaniu „Rodzaj projektu” powtarza się dwa razy | „Zmień” w wierszu tytułu, bez powtórzonej etykiety |
| A12 | Średni    | `/proces` na telefonie      | Numer etapu zajmuje osobny wiersz, strona ma ponad 6100 px wysokości                                                                                            | Numer obok tytułu                                  |
| A13 | Średni    | Przekrój na `/`, 1024 px    | Podpis „Dom między drzewami” prawie styka się z akapitem                                                                                                        | Węższy akapit na tej szerokości                    |
| A14 | Niski     | 404                         | Dwa jednakowe przyciski główne obok siebie                                                                                                                      | Drugi jako odnośnik tekstowy                       |

### Bez zmian, świadomie

- Zakończenie „Planujesz budowę lub przebudowę?” jest takie samo na wszystkich stronach z ofertą kontaktu. To jedno z czterech miejsc linii terenu.
- Otwarcia realizacji i `/studio` na telefonach z ekranem 3x są powiększane 1,26–1,35 raza. Pliki źródłowe mają 2048 px, a nowe wymagałyby płatnego generowania.
- Filtr projektów na telefonie zajmuje trzy wiersze. Wszystkie opcje są widoczne od razu, bez ukrytego przewijania.

### Wykluczone: błędy zrzutów, nie strony

- **Puste pole zamiast zdjęcia.** Zdjęcie było wczytane, ale przeglądarka nie zdążyła go narysować w chwili zrzutu. W próbie 48 ujęć zdarzyło się to 14 razy, a każdy następny zrzut był poprawny. Skrypt robi teraz zrzut próbny przed właściwym.
- **„Przejdź do treści” na środku formularza.** Ukryty odnośnik pojawiał się tylko na zrzutach pełnej, przewiniętej strony.

## Iteracja 1 (14.12.2026)

Zrzuty: `artifacts/screenshots/iteracja-1`, porównane z `audyt-1`. Skill: Impeccable (`polish`).

| Nr  | Co zmieniono                                                                      | Wynik                                                                        |
| --- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| A1  | `coverWidth()` w `src/lib/cover-sizes.ts` liczy `sizes` z proporcji pliku i ramki | Na `/` i `/oferta` żadne zdjęcie oferty nie jest powiększane ponad 1,15 raza |
| A2  | Większe pola odnośników, stopka po 48 px                                          | Zero celów poniżej 48 px na 10 adresach i 6 szerokościach                    |
| A3  | Okrągły znacznik przy jednej odpowiedzi                                           | Widać różnicę względem pytań wielokrotnych                                   |
| A4  | „Wyczyść odpowiedzi” pyta o potwierdzenie, focus trafia na „Zostaw”               | Nowe kroki w teście formularza                                               |
| A5  | Aktywna usługa wyróżniona kolorem zamiast przesunięcia                            | Wspólna lewa krawędź                                                         |
| A6  | „Próbki”: zdjęcie na 7 kolumnach, kolumna przerwy, tekst na 4                     | Odstęp podobny do sąsiedniej sekcji                                          |
| A7  | Odstęp nad pasem ze zdjęciem na `/proces`                                         | Pas jest osobną sekcją                                                       |
| A8  | Usługi bez numerów, etapy z numerami                                              | Numer oznacza tylko kolejność                                                |
| A10 | Niżej nagłówek na 768 px, podpis co najmniej 24 px pod linią terenu               | Sprawdzone na 768 i 1920 px                                                  |
| A14 | „Strona główna” na 404 i stronie błędu jest odnośnikiem                           | Jeden przycisk główny                                                        |

## Iteracja 2 (14.12.2026)

Zrzuty: `artifacts/screenshots/iteracja-2`, porównane z `iteracja-1`.

| Nr  | Co zmieniono                                                                               | Wynik                                              |
| --- | ------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| A11 | „Zmień” w wierszu tytułu, mniejsze wcięcie numeru, bez powtórzonej etykiety w podsumowaniu | Krótsze i równe wiersze na telefonie               |
| A12 | Numer etapu w wierszu tytułu na telefonie                                                  | Strona krótsza, nagłówek czyta się razem z numerem |
| A13 | Węższy akapit przekroju od 1024 do 1439 px                                                 | Podpis nie styka się z tekstem                     |

**Przeniesione:** A9 (samotne litery na końcach wierszy) do zadania 5.1 i tam zamknięte (14.12.2026): twarde spacje wstawia `scripts/keep-short-words.mjs`, pilnują ich testy.

**Sprawdzenia po iteracji 2:** ESLint, typecheck i build przechodzą. Playwright: 51 testów zaliczonych, 18 celowo pominiętych. Detektor Impeccable: brak uwag. Strony błędu (`error.tsx`) nie wywołano na żywo.
