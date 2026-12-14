/** The five steps of the consultation form, in order. */
export const consultationSteps = [
  {
    name: 'Rodzaj projektu',
    text: 'Dom, wnętrze, budynek usługowy, przebudowa albo coś innego.',
  },
  {
    name: 'Inwestycja',
    text: 'Lokalizacja, powierzchnia, działka, orientacyjny budżet i termin.',
  },
  {
    name: 'Preferencje',
    text: 'Kto będzie korzystał z budynku, czego potrzebuje i jakie materiały lubi.',
  },
  {
    name: 'Kontakt',
    text: 'Imię i nazwisko, e-mail, a jeśli chcesz, także telefon.',
  },
  {
    name: 'Podsumowanie',
    text: 'Wszystkie odpowiedzi na jednej stronie. Możesz je poprawić i skopiować.',
  },
] as const;

export const projectTypes = {
  house: 'Dom jednorodzinny',
  interior: 'Wnętrze',
  commercial: 'Budynek usługowy',
  conversion: 'Przebudowa',
  other: 'Inny projekt',
} as const;

export const plotOptions = {
  owned: 'Tak, już mam',
  buying: 'Jestem w trakcie zakupu',
  searching: 'Jeszcze szukam',
  notNeeded: 'Ten projekt tego nie wymaga',
} as const;

export const budgetOptions = {
  upTo200: 'Do 200 tys. zł',
  upTo500: 'Od 200 do 500 tys. zł',
  upTo1000: 'Od 500 tys. do 1 mln zł',
  upTo2000: 'Od 1 do 2 mln zł',
  over2000: 'Powyżej 2 mln zł',
  unknown: 'Jeszcze nie wiem',
} as const;

export const timelineOptions = {
  halfYear: 'W ciągu pół roku',
  year: 'W ciągu roku',
  later: 'Za rok lub później',
  open: 'Bez konkretnego terminu',
} as const;

export const styleOptions = {
  simple: 'Prosta bryła, mało podziałów',
  regional: 'Forma oparta na miejscowej tradycji',
  existing: 'Nawiązanie do istniejącego budynku',
  undecided: 'Nie mam jeszcze zdania',
} as const;

export const materialOptions = {
  wood: 'Drewno',
  stone: 'Kamień',
  brick: 'Cegła',
  concrete: 'Beton',
  plaster: 'Tynk',
  metal: 'Stal i blacha',
} as const;

/** Field names as shown next to the inputs and in the summary. */
export const fieldLabels = {
  projectType: 'Rodzaj projektu',
  location: 'Lokalizacja',
  area: 'Powierzchnia w m²',
  plot: 'Działka lub budynek',
  budget: 'Orientacyjny budżet',
  timeline: 'Planowany początek prac',
  style: 'Styl architektoniczny',
  users: 'Liczba użytkowników',
  needs: 'Potrzeby funkcjonalne',
  materials: 'Preferowane materiały',
  extra: 'Dodatkowe wymagania',
  name: 'Imię i nazwisko',
  email: 'E-mail',
  phone: 'Telefon',
  consent: 'Przetwarzanie danych',
} as const;

export const emptyAnswer = 'Bez odpowiedzi';
