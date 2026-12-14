export interface ProcessStage {
  number: number;
  name: string;
  summary: string;
  description: readonly string[];
  fromInvestor: string;
  outcome: string;
}

export const processStages: readonly ProcessStage[] = [
  {
    number: 1,
    name: 'Rozmowa i analiza potrzeb',
    summary:
      'Spotykamy się na działce. Pytamy, jak wygląda twój zwykły dzień, i sprawdzamy, co można tu wybudować.',
    description: [
      'Pierwsze spotkanie najlepiej odbyć na miejscu. Oglądamy dojazd, spadek terenu, drzewa, sąsiednie budynki i kierunki, z których wieje.',
      'Równolegle czytamy plan miejscowy albo warunki zabudowy. Ustalamy dopuszczalną wysokość, kąt dachu i odległości od granic, zanim powstanie pierwszy szkic.',
    ],
    fromInvestor:
      'Numer działki, dokumenty planistyczne, jeśli je masz, i lista pomieszczeń. Może być niekompletna.',
    outcome:
      'Pisemny program: co ma powstać, w jakich granicach i z jakim budżetem.',
  },
  {
    number: 2,
    name: 'Koncepcja',
    summary:
      'Pokazujemy ustawienie budynku, plan i przekrój. Pracujemy na makiecie, bo łatwiej na niej ocenić skalę.',
    description: [
      'Zaczynamy od ustawienia budynku na działce i od przekroju. Dopiero potem rysujemy elewacje.',
      'Przygotowujemy jedną koncepcję z uzasadnieniem, a nie trzy warianty do wyboru. Jeśli coś w niej nie działa, wracamy do założeń i poprawiamy.',
    ],
    fromInvestor:
      'Uwagi do planu. Najbardziej pomaga konkretny opis sytuacji, na przykład „wracam z zakupami i mam ręce zajęte”.',
    outcome:
      'Rzuty, przekroje, makieta i wstępny dobór materiałów do akceptacji.',
  },
  {
    number: 3,
    name: 'Projekt budowlany',
    summary:
      'Przygotowujemy dokumenty do pozwolenia na budowę i koordynujemy pracę konstruktora oraz projektantów instalacji.',
    description: [
      'Do zespołu dołączają konstruktor i projektanci instalacji. Uzgadniamy z nimi przebieg kanałów i rur, żeby nie odkrywać kolizji na budowie.',
      'Składamy wniosek w urzędzie i odpowiadamy na wezwania. O tym, ile potrwa procedura, decyduje urząd.',
    ],
    fromInvestor:
      'Pełnomocnictwo, mapa do celów projektowych i badania gruntu. Podpowiemy, komu je zlecić.',
    outcome: 'Projekt złożony z wnioskiem o pozwolenie na budowę.',
  },
  {
    number: 4,
    name: 'Projekt wykonawczy',
    summary:
      'Rysujemy detale, z których korzysta ekipa: okna, schody, styki materiałów, stolarkę.',
    description: [
      'Projekt budowlany wystarcza do pozwolenia, ale nie odpowiada na pytania z budowy. Rysunki wykonawcze pokazują, jak połączyć deskę z cokołem i gdzie kończy się tynk.',
      'Na tej podstawie wykonawcy wyceniają ten sam zakres, więc ich oferty można porównać.',
    ],
    fromInvestor:
      'Decyzje o materiałach i wyposażeniu. Próbki oglądamy razem, przy dziennym świetle.',
    outcome: 'Rysunki detali, zestawienia i opis prac do zapytania ofertowego.',
  },
  {
    number: 5,
    name: 'Wsparcie podczas realizacji',
    summary:
      'Przyjeżdżamy na budowę, odpowiadamy wykonawcy i sprawdzamy zgodność prac z projektem.',
    description: [
      'Podczas nadzoru autorskiego przyjeżdżamy na budowę w ustalonych momentach: przy fundamentach, konstrukcji, oknach i wykończeniu.',
      'Jeśli coś trzeba zmienić, rysujemy rozwiązanie i zapisujemy je w dokumentacji. Nadzór autorski nie zastępuje kierownika budowy ani inspektora.',
    ],
    fromInvestor: 'Kontakt do kierownika budowy i informacja o terminach prac.',
    outcome:
      'Notatki z wizyt, rysunki zamienne i projekt zgodny z tym, co powstało.',
  },
];
