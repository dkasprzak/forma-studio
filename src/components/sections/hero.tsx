import Link from 'next/link';
import { HeroPhoto } from '@/components/sections/hero-photo';
import { ButtonLink } from '@/components/ui/button-link';
import { getProject } from '@/data/projects';

/** Same points as the .terrain-cut clip path, drawn as the heavy ground line. */
const terrainPoints = '0,100 14,97 31,94 47,88 64,84.5 81,78 100,73';

export function Hero() {
  const project = getProject('dom-na-zboczu');
  if (!project) return null;

  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="relative h-[78svh] min-h-[33rem] lg:h-[85svh] lg:max-h-[68rem]">
        <div className="terrain-cut absolute inset-0 overflow-hidden">
          <HeroPhoto photo={project.cover} />
        </div>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <polyline
            points={terrainPoints}
            className="terrain-line fill-none stroke-ziemia"
            strokeWidth={3}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="absolute inset-x-0 top-0 shell pt-24 md:pt-30 lg:pt-[clamp(7.5rem,17svh,12rem)]">
          <h1 id="hero-title" className="type-display">
            Architektura
            <br />
            bliska miejscu
          </h1>
        </div>
      </div>

      <div className="relative shell grid-forma gap-y-10 pt-8 md:-mt-[5svh] lg:-mt-[11svh] lg:pt-0">
        <div className="col-span-full flex flex-col items-start gap-7 md:col-span-4 md:col-start-3 lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <p className="type-lead">
            Projektujemy domy, wnętrza i budynki usługowe. Zaczynamy od działki:
            jej spadku, światła, sąsiedztwa i tego, jak chcesz na niej mieszkać
            lub pracować.
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <ButtonLink href="/projekty">Zobacz projekty</ButtonLink>
            <Link href="/konsultacja" className="py-3 font-medium link-line">
              Porozmawiajmy o projekcie
            </Link>
          </div>
        </div>
        <p className="col-span-full self-end type-note md:col-span-2 md:row-start-1 md:mt-[calc(5svh+1.5rem)] lg:col-span-4 lg:mt-[calc(11svh+1.5rem)]">
          <Link
            href={`/projekty/${project.slug}`}
            className="-my-3.5 inline-block py-3.5 font-medium link-line"
          >
            {project.name}
          </Link>
          <span className="block text-lupek">
            {project.location}, {project.year}
          </span>
          <span className="block tabular text-lupek">
            {project.elevation} m n.p.m.
          </span>
        </p>
      </div>
    </section>
  );
}
