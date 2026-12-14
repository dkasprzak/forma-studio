import Link from 'next/link';
import { projects } from '@/data/projects';

/**
 * One section through the region, from Kraków to Podhale. Every project stands
 * at its real height above sea level; the horizontal position is schematic.
 */
const WIDTH = 1440;
const HEIGHT = 600;

const ground: ReadonlyArray<readonly [number, number]> = [
  [0, 550],
  [100, 540],
  [210, 522],
  [330, 470],
  [425, 484],
  [520, 420],
  [600, 377],
  [690, 306],
  [748, 270],
  [815, 284],
  [890, 252],
  [950, 312],
  [1040, 333],
  [1110, 300],
  [1190, 214],
  [1300, 130],
  [1370, 98],
  [1440, 62],
];

/** Silhouettes drawn around x = 0 with the ground at y = 0. */
const markers: Record<string, { x: number; y: number; shape: string }> = {
  'apartament-07': { x: 100, y: 540, shape: 'M-13 4V-44L0 -54L13 -44V4Z' },
  'adaptacja-starej-stodoly': {
    x: 330,
    y: 470,
    shape: 'M-22 8V-14L0 -38L22 -14V8Z',
  },
  'rezydencja-w-lesie': {
    x: 600,
    y: 377,
    shape: 'M-38 18V-12H-44V-16H4V4H34V8H30V14L0 10Z',
  },
  'dom-miedzy-drzewami': {
    x: 815,
    y: 284,
    shape: 'M-9 -5V-40L10 -30V-5H7V4H5V-5H-4V2H-6V-5Z',
  },
  'pawilon-uslugowy': {
    x: 1040,
    y: 333,
    shape: 'M-34 4V-14H-38V-18H38V-14H34V4Z',
  },
  'dom-na-zboczu': { x: 1300, y: 130, shape: 'M-17 14V-20L1 -40L19 -20V4Z' },
};

/** Where the label sits relative to its marker, so it never covers the ground. */
const labelShift: Record<string, string> = {
  'rezydencja-w-lesie': '-translate-x-[calc(100%-0.75rem)] text-right',
  'dom-miedzy-drzewami': '-translate-x-[calc(100%-0.75rem)] text-right',
  'pawilon-uslugowy': '-translate-x-1/2',
  'dom-na-zboczu': '-translate-x-[calc(100%-0.75rem)] text-right',
};

const byElevation = [...projects].sort((a, b) => b.elevation - a.elevation);

export function TerrainSection() {
  const outline = ground.map(([x, y]) => `${x},${y}`).join(' ');

  return (
    <section
      aria-labelledby="terrain-title"
      className="relative overflow-x-clip"
    >
      <div className="shell lg:-mb-[14vw] xl:absolute xl:inset-x-0 xl:top-0 xl:mb-0">
        <h2 id="terrain-title" className="max-w-[14ch] type-section">
          Od 212 do 968 metrów nad poziomem morza
        </h2>
        <p className="mt-6 max-w-[44ch] type-body text-lupek lg:max-w-[36ch] xl:max-w-[44ch]">
          Sześć projektów na jednym przekroju, od Krakowa po Podhale. Inna jest
          na nich ilość śniegu, siła wiatru, kąt dachu i materiał, który był pod
          ręką.
        </p>
      </div>

      {/* Wide screens: the section itself */}
      <div className="relative hidden aspect-[1440/600] lg:block">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <polygon
            points={`${outline} ${WIDTH},${HEIGHT} 0,${HEIGHT}`}
            className="fill-ziemia"
          />
          {Object.entries(markers).map(([slug, { x, y, shape }]) => (
            <path
              key={slug}
              d={shape}
              transform={`translate(${x} ${y})`}
              className="fill-ziemia"
            />
          ))}
        </svg>
        <ul>
          {byElevation.map((project) => {
            const marker = markers[project.slug];
            if (!marker) return null;
            return (
              <li
                key={project.slug}
                className="absolute"
                style={{
                  left: `${(marker.x / WIDTH) * 100}%`,
                  bottom: `${((HEIGHT - marker.y + 62) / HEIGHT) * 100}%`,
                }}
              >
                <Link
                  href={`/projekty/${project.slug}`}
                  className={`group block w-max max-w-[11rem] py-1 type-note ${
                    labelShift[project.slug] ?? '-translate-x-3'
                  }`}
                >
                  <span className="block tabular text-lupek">
                    {project.elevation} m
                  </span>
                  <span className="block leading-tight font-medium group-hover:underline">
                    {project.name}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Narrow screens: the same heights read from top to bottom */}
      <ol className="shell mt-12 lg:hidden">
        {byElevation.map((project, index) => {
          const previous = byElevation[index - 1];
          const drop = previous ? previous.elevation - project.elevation : 0;
          return (
            <li
              key={project.slug}
              className="border-l-[3px] border-ziemia"
              style={{ paddingTop: `${Math.round(drop / 5)}px` }}
            >
              <Link
                href={`/projekty/${project.slug}`}
                className="relative flex min-h-12 items-baseline gap-4 py-2 pl-8 before:absolute before:top-[1.6rem] before:left-0 before:h-[3px] before:w-5 before:bg-ziemia"
              >
                <span className="w-16 shrink-0 tabular type-item">
                  {project.elevation}
                </span>
                <span>
                  <span className="block font-medium">{project.name}</span>
                  <span className="block type-note text-lupek">
                    {project.location}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
