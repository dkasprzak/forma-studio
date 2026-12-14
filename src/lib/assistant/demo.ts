import {
  budgetOptions,
  materialOptions,
  plotOptions,
  projectTypes,
  styleOptions,
  timelineOptions,
} from '@/data/consultation';
import type { InvestorBrief } from '@/lib/assistant/schema';
import type { Answers } from '@/lib/consultation/schema';

type ProjectType = Answers['projectType'];

const typeTopics: Record<ProjectType, readonly string[]> = {
  house: [
    'Ustawienie domu względem dojazdu, spadku terenu i stron świata.',
    'Liczba kondygnacji i to, czy potrzebny jest garaż lub piwnica.',
  ],
  interior: [
    'Które ściany są nośne, a które można przesunąć.',
    'Stan instalacji i godziny, w których w budynku wolno prowadzić prace.',
  ],
  commercial: [
    'Kto będzie prowadził obiekt i ile osób przebywa w nim jednocześnie.',
    'Dostawy, parkowanie i dostępność dla osób z niepełnosprawnościami.',
  ],
  conversion: [
    'Co w istniejącym budynku warto zachować, a co wymaga naprawy.',
    'Czy zmieni się sposób użytkowania i czy budynek jest pod ochroną konserwatora.',
  ],
  other: [
    'Do czego budynek lub miejsce ma służyć i kto będzie z niego korzystał.',
    'Jakich uzgodnień może wymagać taka inwestycja.',
  ],
};

const plotDocuments = [
  'Numer działki i mapa z zaznaczonymi granicami.',
  'Wypis z planu miejscowego albo decyzja o warunkach zabudowy.',
];

const buildingDocuments = [
  'Rzuty budynku lub lokalu, nawet odręczne albo archiwalne.',
  'Zdjęcia obecnego stanu, także instalacji i miejsc do naprawy.',
];

const typeDocuments: Record<ProjectType, readonly string[]> = {
  house: plotDocuments,
  interior: buildingDocuments,
  commercial: plotDocuments,
  conversion: [...buildingDocuments, 'Numer działki, na której stoi budynek.'],
  other: ['Zdjęcia miejsca i dokumenty, które już masz.'],
};

function sentence(label: string, value: string) {
  return value ? `${label}: ${value}.` : '';
}

function withoutFinalStop(value: string) {
  return value.replace(/[\s.]+$/, '');
}

/** Builds the brief from fixed rules. The same answers give the same text. */
export function createDemoBrief(answers: Answers): InvestorBrief {
  const { projectType, location, area, plot, budget, timeline } = answers;
  const { style, users, needs, materials, extra } = answers;
  const materialNames = materials
    .map((id) => materialOptions[id].toLowerCase())
    .join(', ');

  const brief = [
    `${projectTypes[projectType]}.`,
    sentence('Lokalizacja', withoutFinalStop(location)),
    sentence('Powierzchnia', area && `około ${area}\u00a0m²`),
    sentence('Działka lub budynek', plot && plotOptions[plot].toLowerCase()),
    sentence('Budżet', budget && budgetOptions[budget].toLowerCase()),
    sentence(
      'Początek prac',
      timeline && timelineOptions[timeline].toLowerCase(),
    ),
  ];

  const needsList = [
    sentence('Liczba użytkowników', users),
    sentence('Potrzeby', withoutFinalStop(needs)),
    sentence('Styl', style && styleOptions[style].toLowerCase()),
    sentence('Materiały', materialNames),
    sentence('Dodatkowe wymagania', withoutFinalStop(extra)),
  ].filter(Boolean);

  const topics = [
    ...typeTopics[projectType],
    !area &&
      'Powierzchnia: jakie pomieszczenia są potrzebne i ile mniej więcej mają mieć metrów.',
    (!budget || budget === 'unknown') &&
      'Budżet: jaka kwota jest górną granicą i co ma obejmować.',
    !timeline && 'Termin: czy jakaś data jest z góry ustalona.',
    !needs && 'Zwykły dzień użytkowników i pomieszczenia, których potrzebują.',
    (plot === 'searching' || plot === 'buying') &&
      'Na co zwrócić uwagę przed zakupem działki lub budynku.',
  ].filter((topic) => topic !== false);

  return {
    brief: brief.filter(Boolean).join(' '),
    needs:
      needsList.length > 0
        ? needsList
        : ['W formularzu nie ma jeszcze odpowiedzi na pytania o potrzeby.'],
    topics,
    documents: [
      ...typeDocuments[projectType],
      'Lista pomieszczeń lub funkcji z podziałem na konieczne i opcjonalne.',
    ],
    nextSteps: [
      plot === 'searching'
        ? 'Wybierz dwie lub trzy działki albo budynki do porównania.'
        : 'Zbierz dokumenty z listy „Co przygotować”.',
      'Uzupełnij pytania, które zostały bez odpowiedzi.',
      'Umów rozmowę z architektem, najlepiej na miejscu inwestycji.',
    ],
  };
}
