import Link from 'next/link';
import { ProjectCaption } from '@/components/projects/project-caption';
import { Photograph } from '@/components/ui/photograph';
import { getFeaturedProjects } from '@/data/projects';

/**
 * A 3:2 frame on eight columns is as tall as a 3:4 frame on four, so a narrow
 * and a wide photograph fill a whole row. The second row mirrors the first.
 * The wide frame sets the height; the narrow one stretches over the gutter.
 */
const narrow = {
  upright: true,
  span: 'md:col-span-2 lg:col-span-4',
  ratio: 'aspect-[4/5] md:aspect-auto md:h-full',
  sizes: '(max-width: 767px) 92vw, 31vw',
};
const wide = {
  upright: false,
  span: 'md:col-span-4 lg:col-span-8',
  ratio: 'aspect-[3/2]',
  sizes: '(max-width: 767px) 92vw, 62vw',
};
const frames = [narrow, wide, wide, narrow];

export function SelectedProjects() {
  return (
    <section aria-labelledby="selected-title" className="section-gap">
      <div className="shell">
        <h2 id="selected-title" className="mb-12 type-section lg:mb-20">
          Wybrane projekty
        </h2>

        <ul className="grid-forma">
          {getFeaturedProjects().map((project, index) => {
            const frame = frames[index % frames.length] ?? wide;
            return (
              <li
                key={project.slug}
                className={`col-span-full row-span-2 mb-14 grid grid-rows-subgrid lg:mb-20 ${frame.span}`}
              >
                <Link
                  href={`/projekty/${project.slug}`}
                  className="group row-span-2 grid grid-rows-subgrid"
                >
                  <span className="photo-reveal block">
                    <Photograph
                      photo={frame.upright ? project.companion : project.cover}
                      ratio={frame.ratio}
                      sizes={frame.sizes}
                      className="transition-transform duration-700 ease-forma group-hover:scale-[1.025]"
                    />
                  </span>
                  <ProjectCaption project={project} className="mt-5" />
                </Link>
              </li>
            );
          })}
        </ul>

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
