import type { Photo } from '@/types/project';

export const studioPhotos = {
  workshop: {
    src: '/images/studio/01-pracownia.webp',
    width: 2400,
    height: 1357,
    alt: 'Długi sosnowy stół z makietami i próbkami, na ścianie przypięte przekroje, po lewej wysokie okno.',
    caption: 'Stół z makietami i próbkami',
    focus: '60% 50%',
  },
  model: {
    src: '/images/studio/02-makieta-terenu.webp',
    width: 1744,
    height: 2336,
    alt: 'Makieta stoku z warstw szarej tektury, w zboczu ustawiony mały drewniany model domu.',
    caption: 'Makieta terenu z tektury',
  },
  samples: {
    src: '/images/studio/03-probki.webp',
    width: 2048,
    height: 1360,
    alt: 'Próbki na betonowym blacie: modrzew świeży i poszarzały, piaskowiec, dolomit, beton, tynk wapienny i czarny świerk.',
    caption: 'Modrzew przed i po kilku latach na elewacji, kamień, beton, tynk',
  },
} satisfies Record<string, Photo>;

export const workshopNotes = {
  model: {
    title: 'Makieta powstaje przed elewacją',
    text: [
      'Najpierw wycinamy z tektury teren, warstwica po warstwicy. Na nim ustawiamy bryłę i przesuwamy ją, aż zgodzą się wjazd, widok i spadek.',
      'Na makiecie od razu widać, ile ziemi trzeba wywieźć i czyje okna będą naprzeciwko. Na wizualizacji łatwo to przeoczyć.',
    ],
  },
  samples: {
    title: 'Próbki oglądamy na dworze',
    text: [
      'Kładziemy je w słońcu i w cieniu, a potem polewamy wodą. Obok świeżej deski modrzewiowej leży taka, która wisiała kilka lat na elewacji.',
      'Dzięki temu decydujesz o kolorze, jaki dom będzie miał przez większość czasu, a nie w dniu odbioru.',
    ],
  },
} as const;

export const boundaries = [
  {
    term: 'Nie rysujemy trzech wariantów',
    text: 'Pokazujemy jedną koncepcję i tłumaczymy, skąd się wzięła. Jeśli nie działa, wracamy do założeń.',
  },
  {
    term: 'Nie projektujemy bez wizyty',
    text: 'Mapa nie pokaże hałasu z drogi ani tego, gdzie w marcu stoi woda. Działkę musimy zobaczyć.',
  },
  {
    term: 'Nie obiecujemy terminu pozwolenia',
    text: 'Odpowiadamy za kompletny wniosek. O dacie decyzji rozstrzyga urząd.',
  },
  {
    term: 'Nie kierujemy budową',
    text: 'Prowadzimy nadzór autorski. Kierownika budowy zatrudniasz osobno i najlepiej, żeby nie zależał od wykonawcy.',
  },
] as const;
