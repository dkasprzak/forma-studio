import type { Photo, Project, ProjectCategory } from '@/types/project';

const WIDE = { width: 2400, height: 1357 } as const;
const LANDSCAPE = { width: 2048, height: 1360 } as const;
const PORTRAIT = { width: 1744, height: 2336 } as const;

export const categoryLabels: Record<ProjectCategory, string> = {
  mieszkaniowa: 'Architektura mieszkaniowa',
  wnetrza: 'Wnętrza',
  komercyjna: 'Architektura komercyjna',
  adaptacje: 'Adaptacje',
};

export const projects: readonly Project[] = [
  {
    slug: 'dom-na-zboczu',
    name: 'Dom na zboczu',
    location: 'Podhale',
    year: 2025,
    area: 186,
    elevation: 968,
    categories: ['mieszkaniowa'],
    status: 'Ukończony',
    summary:
      'Dom stoi w poprzek stoku. Od strony drogi widać tylko dach i jedno długie okno.',
    lead: 'Działka opada o siedem metrów i jest widoczna z całej doliny. Dom miał zmieścić pięcioosobową rodzinę i nie zasłonić łąki sąsiadom.',
    premise: [
      'Plan miejscowy wymagał dachu o nachyleniu 45 stopni. Przyjęliśmy ten kąt i usunęliśmy wszystko, co zwykle go komplikuje: okapy, lukarny i wykusze. Została prosta, wydłużona bryła.',
      'Dolna kondygnacja jest wkopana w stok. Mieści wejście, garaż i pomieszczenia techniczne. Część dzienna jest wyżej i ma jedno okno na całą długość ściany, ustawione na wysokości wzroku osoby siedzącej.',
      'Taras wycięliśmy w narożniku bryły, zamiast go dostawiać. Dach osłania go od halnego, więc można z niego korzystać także jesienią.',
    ],
    materialsIntro:
      'Ściany i dach mają tę samą okładzinę. Modrzew nie był malowany i w ciągu kilku sezonów wyrówna się do srebrnej szarości.',
    materials: [
      {
        name: 'Modrzew',
        use: 'deski pionowe na ścianach i dachu, bez powłoki',
      },
      {
        name: 'Beton',
        use: 'cokół i mur oporowy z odciskiem szalunku z desek',
      },
      { name: 'Wełna drzewna', use: 'ocieplenie ścian i połaci' },
      { name: 'Stal ocynkowana', use: 'balustrada tarasu i obróbki' },
    ],
    cover: {
      ...WIDE,
      src: '/images/dom-na-zboczu/01-widok-z-laki.webp',
      alt: 'Wydłużony dom z szarego modrzewia na stromej łące, za nim świerki i pasmo gór we mgle.',
      caption: 'Widok z dolnej części łąki',
      focus: '78% 50%',
    },
    companion: {
      ...PORTRAIT,
      src: '/images/dom-na-zboczu/05-taras.webp',
      alt: 'Zadaszony taras obłożony modrzewiem, z ławką i widokiem na stok oraz góry.',
      caption: 'Taras wycięty w narożniku bryły',
    },
    gallery: [
      {
        ...LANDSCAPE,
        src: '/images/dom-na-zboczu/02-pokoj-dzienny.webp',
        alt: 'Pokój dzienny pod skośnym sufitem z desek, z długim oknem i betonową ławą.',
        caption: 'Okno na wysokości wzroku osoby siedzącej',
        placement: 'wide-right',
      },
      {
        ...PORTRAIT,
        src: '/images/dom-na-zboczu/03-cokol.webp',
        alt: 'Narożnik domu: deski modrzewiowe kończą się szczeliną nad betonowym cokołem.',
        caption: 'Szczelina między deską a cokołem',
        placement: 'narrow-left',
      },
      {
        ...LANDSCAPE,
        src: '/images/dom-na-zboczu/04-dach.webp',
        alt: 'Drewniany dach domu widziany z góry stoku, w dole dolina wypełniona mgłą.',
        caption: 'Od strony drogi dom kończy się na linii dachu',
        placement: 'offset-right',
      },
    ],
    drawing: {
      ground: [
        [0, 372],
        [190, 350],
        [360, 322],
        [520, 300],
        [520, 318],
        [704, 318],
        [704, 246],
        [860, 214],
        [1030, 168],
        [1200, 140],
      ],
      cut: 'M520 318V190L612 98L704 190V318M520 244H704',
      beyond:
        'M540 208H684M612 98V82M1090 154V40M1072 154V70M1140 150V56M940 190V96',
      level: [560, 244],
      description:
        'Przekrój poprzeczny: dom z dachem 45 stopni wcięty dolną kondygnacją w stok.',
    },
  },
  {
    slug: 'rezydencja-w-lesie',
    name: 'Rezydencja w lesie',
    location: 'Małopolska',
    year: 2024,
    area: 342,
    elevation: 512,
    categories: ['mieszkaniowa', 'wnetrza'],
    status: 'Ukończony',
    summary:
      'Dwa parterowe skrzydła między sosnami. Plan powstał po inwentaryzacji drzew.',
    lead: 'Na działce rosło ponad sto dojrzałych drzew. Zaczęliśmy od ich pomiaru, a dom narysowaliśmy w miejscach, które zostały wolne.',
    premise: [
      'Zamiast jednej dużej bryły są dwa wąskie skrzydła, przesunięte względem siebie zgodnie ze spadkiem terenu. W jednym mieści się część dzienna, w drugim sypialnie.',
      'Skrzydła łączy przejście pod wspólnym dachem. W jego płycie zostawiliśmy otwór na sosnę, która rosła dokładnie na osi.',
      'Las daje dużo cienia, dlatego przeszklenia sięgają od posadzki do stropu. Głęboki okap chroni szkło przed deszczem i igłami, a latem ogranicza przegrzewanie w godzinach, gdy słońce dochodzi do elewacji.',
    ],
    materialsIntro:
      'Piaskowiec pochodzi z okolicy. Beton ma podobną szarość, więc po deszczu oba materiały ciemnieją niemal jednakowo.',
    materials: [
      { name: 'Piaskowiec', use: 'ściany łupane, układane na pełną grubość' },
      { name: 'Beton', use: 'stropodach i okap, deskowanie z sosny' },
      { name: 'Stal w kolorze ciemnego brązu', use: 'ramy przeszkleń' },
      {
        name: 'Dąb olejowany',
        use: 'posadzki w części dziennej i sypialniach',
      },
    ],
    cover: {
      ...LANDSCAPE,
      src: '/images/rezydencja-w-lesie/01-widok-z-lasu.webp',
      alt: 'Parterowy dom z betonowym okapem i kamiennymi ścianami widoczny między pniami drzew.',
      caption: 'Skrzydło dzienne od strony lasu',
      focus: '40% 55%',
    },
    companion: {
      ...PORTRAIT,
      src: '/images/rezydencja-w-lesie/03-przejscie.webp',
      alt: 'Zadaszone przejście między kamienną ścianą a szkłem, przez otwór w dachu wyrasta sosna.',
      caption: 'Przejście między skrzydłami',
    },
    gallery: [
      {
        ...WIDE,
        src: '/images/rezydencja-w-lesie/02-salon.webp',
        alt: 'Salon z betonowym sufitem, kamienną ścianą z kominkiem i szkłem od strony lasu.',
        caption: 'Sufit przechodzi w okap bez zmiany poziomu',
        placement: 'full',
      },
      {
        ...PORTRAIT,
        src: '/images/rezydencja-w-lesie/04-kamien.webp',
        alt: 'Cień gałęzi na łupanym piaskowcu pod betonowym okapem.',
        caption: 'Piaskowiec i beton przed południem',
        placement: 'narrow-right',
      },
    ],
    drawing: {
      ground: [
        [0, 262],
        [210, 270],
        [380, 276],
        [690, 276],
        [690, 306],
        [960, 306],
        [1080, 322],
        [1200, 340],
      ],
      cut: 'M340 190H676V204H660M380 204V276M640 204V276M340 190V204H660M690 226H1010V240H700M730 240V306M950 240V306M690 226V240H1010',
      beyond:
        'M120 266V20M180 268V44M268 272V10M682 276V16M1050 318V30M1110 326V56M1160 332V18M460 204V276M540 204V276M840 240V306',
      level: [420, 276],
      description:
        'Przekrój podłużny: dwa parterowe skrzydła z głębokimi okapami, przesunięte zgodnie ze spadkiem terenu.',
    },
  },
  {
    slug: 'apartament-07',
    name: 'Apartament 07',
    location: 'Kraków',
    year: 2025,
    area: 94,
    elevation: 212,
    categories: ['wnetrza'],
    status: 'Ukończony',
    summary:
      'Mieszkanie w kamienicy z końca XIX wieku. Przywróciliśmy układ pokoi na jednej osi.',
    lead: 'Po powojennych podziałach z trzech pokoi zrobiło się pięć. Rozebraliśmy późniejsze ściany i odsłoniliśmy oś drzwi, która była tu od początku.',
    premise: [
      'Układ wrócił do trzech pokoi w amfiladzie. Z wejścia widać okno w ostatnim z nich, dzięki czemu światło dociera w głąb mieszkania.',
      'Wszystkie sprzęty do przechowywania mieszczą się w jednym dębowym meblu. Biegnie pod oknami jako siedzisko, a na końcu ściany staje się regałem.',
      'Okna skrzynkowe, skrzydła drzwi i klepka pochodzą z budynku. Stolarkę naprawiliśmy, brakujące klepki uzupełniliśmy dębem z odzysku.',
    ],
    materialsIntro:
      'Trzy materiały w całym mieszkaniu. Nowe elementy są proste, żeby nie udawały starych.',
    materials: [
      {
        name: 'Tynk wapienny',
        use: 'ściany, zacierany ręcznie, barwiony w masie',
      },
      { name: 'Dąb', use: 'zabudowa i uzupełnienia jodełki' },
      { name: 'Dolomit', use: 'blat ze zlewem i niski stół' },
      { name: 'Mosiądz', use: 'oryginalne klamki po renowacji' },
    ],
    cover: {
      ...LANDSCAPE,
      src: '/images/apartament-07/01-salon.webp',
      alt: 'Wysoki pokój w kamienicy z dębową ławą pod oknami, kamiennym stołem i jasną sofą.',
      caption: 'Pokój dzienny z ławą pod oknami',
      focus: '45% 60%',
    },
    companion: {
      ...PORTRAIT,
      src: '/images/apartament-07/02-kuchnia.webp',
      alt: 'Kuchnia z dębowymi frontami, blatem z szarego dolomitu i jedną półką.',
      caption: 'Blat i zlew z jednego rodzaju kamienia',
    },
    gallery: [
      {
        ...PORTRAIT,
        src: '/images/apartament-07/04-okno.webp',
        alt: 'Dębowa ława dochodząca do głębokiej wnęki okna skrzynkowego.',
        caption: 'Styk ławy z wnęką okna skrzynkowego',
        placement: 'narrow-left',
      },
      {
        ...LANDSCAPE,
        src: '/images/apartament-07/03-amfilada.webp',
        alt: 'Widok przez dwie pary otwartych drzwi na łóżko i okno w ostatnim pokoju.',
        caption: 'Oś trzech pokoi',
        placement: 'wide-right',
      },
    ],
    drawing: {
      ground: [
        [0, 372],
        [1200, 372],
      ],
      cut: 'M470 372V74L600 34L730 74V372M470 306H730M470 236H730M470 162H730M470 98H730',
      beyond:
        'M250 372V120H470M950 372V104H730M600 236V162M555 236V178H575V236M625 236V178H645V236M300 160H340V200H300ZM380 160H420V200H380ZM780 150H820V190H780ZM860 150H900V190H860ZM300 240H340V280H300ZM380 240H420V280H380ZM780 240H820V280H780ZM860 240H900V280H860Z',
      level: [490, 236],
      description:
        'Przekrój przez kamienicę: mieszkanie zajmuje drugie piętro, pokoje łączy jedna oś.',
    },
  },
  {
    slug: 'dom-miedzy-drzewami',
    name: 'Dom między drzewami',
    location: 'Orawa',
    year: 2026,
    area: 78,
    elevation: 684,
    categories: ['mieszkaniowa'],
    status: 'Ukończony',
    summary:
      'Mały dom na ośmiu słupach. Żadne drzewo nie zostało wycięte, korzenie są nienaruszone.',
    lead: 'Właścicielka pracuje zdalnie i chciała mieszkać w lesie, nie obok niego. Wolnego miejsca między świerkami było tyle, ile zajmuje duży pokój.',
    premise: [
      'Dom rośnie w górę, bo na boki nie mógł. Na dole jest kuchnia i łazienka, na piętrze pokój do pracy i spania. Razem 78 metrów kwadratowych na rzucie sześć na siedem i pół metra.',
      'Zamiast fundamentu pod całym budynkiem jest osiem punktowych stóp. Miejsce każdej wyznaczyliśmy po ręcznym odsłonięciu korzeni. Woda opadowa nadal wsiąka pod domem.',
      'Elementy ścian przyjechały gotowe i zostały złożone bez dźwigu. Wjazd ciężkiego sprzętu wymagałby wycinki, której chcieliśmy uniknąć.',
    ],
    materialsIntro:
      'Z zewnątrz dom jest czarny, żeby nie odcinał się od pni. W środku jest z jasnego świerku.',
    materials: [
      { name: 'Świerk barwiony na czarno', use: 'elewacja z desek pionowych' },
      { name: 'Świerk naturalny', use: 'ściany, sufity i stała zabudowa' },
      { name: 'Stal ocynkowana', use: 'osiem słupów na stopach betonowych' },
      { name: 'Blacha na rąbek', use: 'dach jednospadowy' },
    ],
    cover: {
      ...WIDE,
      src: '/images/dom-miedzy-drzewami/02-zmierzch.webp',
      alt: 'Czarny dom z jednym oświetlonym oknem między pniami świerków o zmierzchu.',
      caption: 'Dom po zmierzchu, widok ze ścieżki',
      focus: '30% 60%',
    },
    companion: {
      ...PORTRAIT,
      src: '/images/dom-miedzy-drzewami/01-wsrod-swierkow.webp',
      alt: 'Wąski czarny dom z jednospadowym dachem i kwadratowym oknem, stojący wśród wysokich świerków.',
      caption: 'Wejście od strony polany',
      focus: '50% 45%',
    },
    gallery: [
      {
        ...LANDSCAPE,
        src: '/images/dom-miedzy-drzewami/03-pokoj-na-pietrze.webp',
        alt: 'Pokój wyłożony świerkiem z kwadratowym oknem na las i wąskim blatem do pracy.',
        caption: 'Pokój do pracy na piętrze',
        placement: 'wide-left',
      },
      {
        ...PORTRAIT,
        src: '/images/dom-miedzy-drzewami/04-slup.webp',
        alt: 'Stalowy słup podtrzymujący czarną elewację, ustawiony między korzeniami świerka.',
        caption: 'Stopa fundamentowa między korzeniami',
        placement: 'offset-right',
      },
    ],
    drawing: {
      ground: [
        [0, 318],
        [260, 324],
        [470, 330],
        [700, 338],
        [940, 342],
        [1200, 352],
      ],
      cut: 'M520 306V86L680 136V306ZM520 208H680M540 306V333M660 306V337',
      beyond:
        'M130 320V10M214 322V36M392 328V6M452 330V24M748 339V8M812 340V40M1000 344V12M1104 348V30M560 134H610V184H560Z',
      level: [580, 306],
      description:
        'Przekrój: dwukondygnacyjny dom na słupach między pniami świerków, teren pozostaje nienaruszony.',
    },
  },
  {
    slug: 'pawilon-uslugowy',
    name: 'Pawilon usługowy',
    location: 'Nowy Targ',
    year: 2024,
    area: 320,
    elevation: 594,
    categories: ['komercyjna', 'wnetrza'],
    status: 'Ukończony',
    summary:
      'Kawiarnia i sala wystawowa rzemiosła pod jednym dachem. Konstrukcja jest zarazem elewacją.',
    lead: 'Inwestor potrzebował dwóch niezależnych lokali i budynku, który da się później podzielić inaczej. Parter miał być otwarty na plac także poza godzinami pracy.',
    premise: [
      'Pawilon opiera się na słupach z drewna klejonego ustawionych co 2,4 metra. Ściany wewnętrzne niczego nie podtrzymują, więc można je przesunąć bez zmian w konstrukcji.',
      'Szkło jest cofnięte o dwa metry względem słupów. Powstał podcień, w którym można usiąść podczas deszczu, nawet gdy lokale są zamknięte.',
      'Plac przed budynkiem ma tę samą posadzkę co wnętrze. Zamiast miejsc postojowych od frontu posadzono brzozy, a parking znalazł się z boku działki.',
    ],
    materialsIntro:
      'Widoczne drewno jest konstrukcją, a nie okładziną. Złącza stalowe ukryliśmy wewnątrz słupów ze względu na ogień i wygląd.',
    materials: [
      { name: 'Drewno klejone świerkowe', use: 'słupy i belki' },
      { name: 'Beton płukany', use: 'plac, podcień i lada' },
      { name: 'Szkło', use: 'ściany zewnętrzne na całą wysokość' },
      { name: 'Blacha powlekana', use: 'krawędź dachu' },
    ],
    cover: {
      ...WIDE,
      src: '/images/pawilon-uslugowy/01-front.webp',
      alt: 'Długi parterowy pawilon z drewnianymi słupami, przed nim brzozy i jasny plac.',
      caption: 'Elewacja od strony placu',
      focus: '50% 70%',
    },
    companion: {
      ...PORTRAIT,
      src: '/images/pawilon-uslugowy/03-wezel.webp',
      alt: 'Połączenie drewnianego słupa z belką pod wąską krawędzią dachu.',
      caption: 'Połączenie słupa z belką',
    },
    gallery: [
      {
        ...LANDSCAPE,
        src: '/images/pawilon-uslugowy/04-podcien.webp',
        alt: 'Podcień między rzędem drewnianych słupów a szklaną ścianą, mokry plac po deszczu.',
        caption: 'Podcień jest otwarty przez całą dobę',
        placement: 'offset-right',
      },
      {
        ...LANDSCAPE,
        src: '/images/pawilon-uslugowy/02-sala.webp',
        alt: 'Sala kawiarni z drewnianymi belkami, betonową ladą i stołami przy oknach.',
        caption: 'Sala kawiarni',
        placement: 'full',
      },
    ],
    drawing: {
      ground: [
        [0, 322],
        [300, 322],
        [300, 314],
        [900, 314],
        [900, 322],
        [1200, 326],
      ],
      cut: 'M310 188H890V206H310ZM392 206V314M872 206V314M330 206V314',
      beyond:
        'M452 206V314M512 206V314M572 206V314M632 206V314M692 206V314M752 206V314M812 206V314M120 322V90M150 322V112M196 322V76M1010 323V96M1054 324V120',
      level: [560, 314],
      description:
        'Przekrój podłużny: parterowy pawilon na regularnej siatce słupów, z podcieniem od strony placu.',
    },
  },
  {
    slug: 'adaptacja-starej-stodoly',
    name: 'Adaptacja starej stodoły',
    location: 'Pogórze Wiśnickie',
    year: 2023,
    area: 168,
    elevation: 341,
    categories: ['adaptacje', 'mieszkaniowa'],
    status: 'Ukończony',
    summary:
      'Dom w kamiennej stodole. Nowe ściany stoją obok starych i nigdzie ich nie dotykają.',
    lead: 'Stodoła miała zdrową więźbę i przesiąknięte wilgocią mury. Inwestorzy chcieli w niej zamieszkać tak, żeby nadal było widać, czym była.',
    premise: [
      'Sypialnie, łazienkę i kuchnię zebraliśmy w jesionowej skrzyni wstawionej do środka. Ma własną konstrukcję i ogrzewanie. Resztę zajmuje izba dzienna otwarta aż po kalenicę.',
      'Dawny wjazd dla wozów jest teraz największym oknem. Drewniane okiennice składają się na boki, a zimą zamyka się je na noc.',
      'Mury osuszyliśmy i wyspoinowaliśmy zaprawą wapienną. Cement zatrzymałby wilgoć w kamieniu. Trzy z jedenastu wiązarów wymagały naprawy, pozostałe tylko oczyszczono.',
    ],
    materialsIntro:
      'Łatwo odróżnić, co jest stare, a co nowe. Kamień i ciemne drewno były tu wcześniej, jasny jesion i beton dodaliśmy my.',
    materials: [
      { name: 'Piaskowiec', use: 'istniejące mury, nowe spoiny wapienne' },
      { name: 'Drewno istniejące', use: 'więźba i deskowanie po oczyszczeniu' },
      {
        name: 'Sklejka jesionowa',
        use: 'wstawiona skrzynia, schody i zabudowa',
      },
      { name: 'Dachówka płaska', use: 'nowe pokrycie w grafitowym kolorze' },
    ],
    cover: {
      ...LANDSCAPE,
      src: '/images/adaptacja-starej-stodoly/01-od-strony-sadu.webp',
      alt: 'Kamienna stodoła z ciemnym drewnem i dużym przeszkleniem w miejscu dawnych wrót.',
      caption: 'Przeszklenie w miejscu dawnych wrót',
      focus: '55% 65%',
    },
    companion: {
      ...PORTRAIT,
      src: '/images/adaptacja-starej-stodoly/02-nowe-w-starym.webp',
      alt: 'Jasna skrzynia ze sklejki i schody wstawione między kamienną ścianę a starą więźbę.',
      caption: 'Nowa skrzynia odsunięta od muru',
    },
    gallery: [
      {
        ...WIDE,
        src: '/images/adaptacja-starej-stodoly/03-izba-dzienna.webp',
        alt: 'Wysoka izba z odsłoniętą więźbą, długim stołem i widokiem na pola przez dawny wjazd.',
        caption: 'Izba dzienna otwarta po kalenicę',
        placement: 'full',
      },
      {
        ...PORTRAIT,
        src: '/images/adaptacja-starej-stodoly/04-styk.webp',
        alt: 'Narożnik, w którym spotykają się kamień, stare deski i nowa rama okienna.',
        caption: 'Kamień, stare deski i nowa rama okna',
        placement: 'narrow-left',
      },
    ],
    drawing: {
      ground: [
        [0, 336],
        [330, 328],
        [440, 324],
        [760, 324],
        [900, 318],
        [1200, 300],
      ],
      cut: 'M440 324V214H458V324M742 324V214H760V324M424 220L600 52L776 220M620 324V166H722V324M620 240H722',
      beyond:
        'M500 148H700M600 52V148M540 110L600 148L660 110M486 324V236H590V324M150 332V214M150 250L118 206M150 238L184 196M150 222L136 180',
      level: [470, 324],
      description:
        'Przekrój poprzeczny: nowa skrzynia stoi wewnątrz dawnej stodoły i nie dotyka jej murów.',
    },
  },
];

/** The four projects shown on the home page, in order of appearance. */
const featuredSlugs = [
  'dom-na-zboczu',
  'rezydencja-w-lesie',
  'apartament-07',
  'dom-miedzy-drzewami',
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return featuredSlugs.flatMap((slug) => getProject(slug) ?? []);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length] as Project;
}

/** Every photograph of a project, in the order it appears on its page. */
export function getProjectPhotos(project: Project): Photo[] {
  return [project.cover, project.companion, ...project.gallery];
}

export function getCategoryNames(project: Project): string {
  const [first, ...rest] = project.categories.map((c) => categoryLabels[c]);
  return [first, ...rest.map((name) => name.toLowerCase())].join(', ');
}
