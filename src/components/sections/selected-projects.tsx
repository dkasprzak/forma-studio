import Link from 'next/link';
import { ProjectCaption } from '@/components/projects/project-caption';
import { Photograph } from '@/components/ui/photograph';
import { getFeaturedProjects } from '@/data/projects';

const hoverScale =
  'transition-transform duration-700 ease-forma group-hover:scale-[1.025]';

/**
 * Four projects, four different frames. The layout is written out by hand
 * because every project gets its own proportions and its own caption position.
 */
export function SelectedProjects() {
  const [slope, forest, apartment, trees] = getFeaturedProjects();
  if (!slope || !forest || !apartment || !trees) return null;

  return (
    <section aria-labelledby="selected-title" className="section-gap">
      <div className="shell">
        <h2 id="selected-title" className="mb-12 type-section lg:mb-20">
          Wybrane projekty
        </h2>

        <Link
          href={`/projekty/${slope.slug}`}
          className="group grid-forma items-end gap-y-5"
        >
          <span className="photo-reveal col-span-full lg:col-span-9">
            <Photograph
              photo={slope.gallery[0] ?? slope.cover}
              sizes="(max-width: 1023px) 92vw, 70vw"
              className={hoverScale}
            />
          </span>
          <ProjectCaption
            project={slope}
            className="col-span-full lg:col-span-3"
          />
        </Link>
      </div>

      <Link
        href={`/projekty/${forest.slug}`}
        className="group mt-20 ml-[clamp(1.25rem,4.5vw,5.5rem)] block md:ml-[24vw] lg:mt-40 lg:ml-[34vw]"
      >
        <span className="photo-reveal block">
          <Photograph
            photo={forest.cover}
            sizes="(max-width: 767px) 95vw, (max-width: 1023px) 76vw, 66vw"
            className={hoverScale}
          />
        </span>
        <ProjectCaption project={forest} className="mt-5" />
      </Link>

      <div className="shell mt-20 grid-forma items-start gap-y-20 lg:mt-32">
        <Link
          href={`/projekty/${apartment.slug}`}
          className="group col-span-3 lg:col-span-4"
        >
          <span className="photo-reveal block">
            <Photograph
              photo={apartment.companion}
              sizes="(max-width: 767px) 70vw, (max-width: 1023px) 46vw, 31vw"
              className={hoverScale}
            />
          </span>
          <ProjectCaption project={apartment} className="mt-5" />
        </Link>
        <Link
          href={`/projekty/${trees.slug}`}
          className="group col-span-full md:col-span-3 md:mt-40 lg:col-span-6 lg:col-start-7 lg:mt-56"
        >
          <span className="photo-reveal block">
            <Photograph
              photo={trees.companion}
              sizes="(max-width: 767px) 92vw, 48vw"
              ratio="aspect-[4/5]"
              className={hoverScale}
            />
          </span>
          <ProjectCaption project={trees} className="mt-5" />
        </Link>
      </div>

      <div className="shell mt-16 lg:mt-24">
        <Link
          href="/projekty"
          className="inline-block py-2 type-lead link-line"
        >
          Wszystkie projekty
        </Link>
      </div>
    </section>
  );
}
