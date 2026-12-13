import { projects } from '@/data/projects';
import type { Photo } from '@/types/project';

export interface Service {
  id: string;
  number: string;
  name: string;
  summary: string;
  scope: readonly string[];
  result: string;
  photo: Photo;
  projectSlug: string;
}

function photoOf(slug: string, file: string): Photo {
  const project = projects.find((item) => item.slug === slug);
  const photo = project
    ? [project.cover, project.companion, ...project.gallery].find((item) =>
        item.src.endsWith(file),
      )
    : undefined;
  if (!photo) throw new Error(`Missing service photo: ${slug}/${file}`);
  return photo;
}

export const services: readonly Service[] = [
  {
    id: 'architektura-mieszkaniowa',
    number: '01',
    name: 'Architektura mieszkaniowa',
    summary:
      'Domy jednorodzinne i rezydencje, od analizy działki do nadzoru na budowie.',
    scope: [
      'analiza działki, planu miejscowego lub warunków zabudowy',
      'projekt koncepcyjny z makietą',
      'projekt budowlany i techniczny z branżami',
      'projekt wykonawczy i nadzór autorski',
    ],
    result:
      'Komplet projektów potrzebnych do uzyskania pozwolenia, wyceny i budowy domu.',
    photo: photoOf('dom-na-zboczu', '04-dach.webp'),
    projectSlug: 'dom-na-zboczu',
  },
  {
    id: 'architektura-komercyjna',
    number: '02',
    name: 'Architektura komercyjna',
    summary:
      'Pawilony, lokale usługowe, małe biura i pensjonaty. Budynki, które można później podzielić inaczej.',
    scope: [
      'sprawdzenie, co wolno wybudować na działce',
      'program funkcjonalny uzgodniony z najemcą lub operatorem',
      'projekt budowlany, techniczny i wykonawczy',
      'uzgodnienia przeciwpożarowe, sanitarne i dostępności',
    ],
    result:
      'Projekt przygotowany do przetargu na wykonawcę, z opisem standardu wykończenia.',
    photo: photoOf('pawilon-uslugowy', '02-sala.webp'),
    projectSlug: 'pawilon-uslugowy',
  },
  {
    id: 'projektowanie-wnetrz',
    number: '03',
    name: 'Projektowanie wnętrz',
    summary:
      'Mieszkania w kamienicach i wnętrza domów. Układ, światło, zabudowa stolarska i materiały.',
    scope: [
      'inwentaryzacja i pomiar',
      'nowy układ pomieszczeń i instalacji',
      'rysunki zabudowy dla stolarza',
      'zestawienie materiałów, opraw i wyposażenia',
    ],
    result:
      'Rysunki, z których mogą pracować ekipa remontowa i stolarz, oraz lista zakupów.',
    photo: photoOf('apartament-07', '02-kuchnia.webp'),
    projectSlug: 'apartament-07',
  },
  {
    id: 'przebudowy-i-adaptacje',
    number: '04',
    name: 'Przebudowy i adaptacje',
    summary:
      'Stodoły, domy z lat 60. i 70., kamienice. Najpierw sprawdzamy, co można zachować.',
    scope: [
      'inwentaryzacja budynku i odkrywki',
      'ocena stanu konstrukcji z uprawnionym konstruktorem',
      'uzgodnienia z konserwatorem, jeśli są wymagane',
      'projekt zmiany sposobu użytkowania lub przebudowy',
    ],
    result:
      'Projekt, w którym wiadomo, co zostaje, co wymaga naprawy, a co jest nowe.',
    photo: photoOf('adaptacja-starej-stodoly', '02-nowe-w-starym.webp'),
    projectSlug: 'adaptacja-starej-stodoly',
  },
  {
    id: 'konsultacje-architektoniczne',
    number: '05',
    name: 'Konsultacje architektoniczne',
    summary:
      'Pomoc przed zakupem działki, przy wyborze projektu gotowego albo w trakcie budowy.',
    scope: [
      'wizyta na działce lub w budynku',
      'przegląd dokumentów planistycznych',
      'omówienie możliwości i ograniczeń',
      'notatka z wnioskami po spotkaniu',
    ],
    result:
      'Krótka notatka, która pomaga zdecydować, czy i jak prowadzić inwestycję dalej.',
    photo: photoOf('rezydencja-w-lesie', '03-przejscie.webp'),
    projectSlug: 'rezydencja-w-lesie',
  },
];
