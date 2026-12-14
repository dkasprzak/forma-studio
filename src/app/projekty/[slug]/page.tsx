import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { narrowFrame, wideFrame } from '@/components/projects/frames';
import { GalleryPhoto, GalleryProvider } from '@/components/projects/gallery';
import { SectionDrawing } from '@/components/projects/section-drawing';
import { Photograph } from '@/components/ui/photograph';
import {
  getCategoryNames,
  getNextProject,
  getProject,
  getProjectPhotos,
  projects,
} from '@/data/projects';
import { pageMetadata } from '@/lib/metadata';
import type { PhotoPlacement } from '@/types/project';

type Props = PageProps<'/projekty/[slug]'>;

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name}, ${project.location}`,
    description: `${project.summary} Powierzchnia ${project.area} m², ${project.year}.`,
    path: `/projekty/${project.slug}`,
    image: project.cover,
  });
}

const placements: Record<
  PhotoPlacement,
  { className: string; ratio: string; sizes: string }
> = {
  full: {
    className: 'mx-[calc(50%-50vw)] [&_figcaption]:shell',
    ratio: 'aspect-[3/2] md:aspect-[16/9]',
    sizes: '100vw',
  },
  half: {
    className: 'md:col-span-3 lg:col-span-6',
    ratio: 'aspect-[3/2]',
    sizes: '(max-width: 767px) 92vw, 46vw',
  },
  narrow: {
    className: narrowFrame.span,
    ratio: narrowFrame.ratio,
    sizes: narrowFrame.sizes,
  },
  wide: {
    className: wideFrame.span,
    ratio: wideFrame.ratio,
    sizes: wideFrame.sizes,
  },
};

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);
  const facts = [
    ['Lokalizacja', project.location],
    ['Rok', String(project.year)],
    ['Powierzchnia', `${project.area} m²`],
    ['Kategoria', getCategoryNames(project)],
    ['Status', project.status],
  ];

  return (
    <GalleryProvider photos={getProjectPhotos(project)}>
      <article className="pt-22 lg:pt-28">
        <GalleryPhoto
          photo={project.cover}
          sizes="(max-width: 767px) 160vw, 100vw"
          ratio="aspect-[4/5] md:aspect-[16/9] md:max-h-[80svh] md:w-full"
          caption={false}
          priority
        />

        <header className="shell grid-forma gap-y-10 pt-8 lg:pt-12">
          <h1 className="col-span-full type-title lg:col-span-8">
            {project.name}
          </h1>
          <dl className="col-span-full grid grid-cols-2 gap-x-4 gap-y-4 self-end type-note md:grid-cols-3 lg:col-span-4 lg:grid-cols-2">
            {facts.map(([term, value]) => (
              <div key={term}>
                <dt className="text-lupek">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section
          aria-labelledby="premise-title"
          className="shell grid-forma gap-y-12 pt-20 lg:pt-36"
        >
          <div className="col-span-full md:col-span-3 lg:col-span-6">
            <h2 id="premise-title" className="sr-only">
              Założenia projektowe
            </h2>
            <p className="type-lead">{project.lead}</p>
            <div className="mt-10 grid gap-5 lg:mt-14">
              {project.premise.map((paragraph) => (
                <p key={paragraph} className="max-w-[60ch]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <GalleryPhoto
            photo={project.companion}
            sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 39vw"
            className="col-span-full md:col-span-3 lg:col-span-5 lg:col-start-8"
          />
        </section>

        <section aria-label="Przekrój" className="pt-20 lg:pt-36">
          <SectionDrawing project={project} />
        </section>

        <section
          aria-labelledby="materials-title"
          className="shell grid-forma gap-y-8 py-20 lg:grid-rows-[auto_1fr] lg:gap-y-14 lg:py-36"
        >
          <h2
            id="materials-title"
            className="col-span-full type-section lg:col-span-4"
          >
            Materiały
          </h2>
          <div
            className={`col-span-full lg:col-span-7 lg:col-start-6 lg:row-span-2 ${project.detail ? 'md:col-span-3' : ''}`}
          >
            <p className="max-w-[46ch] type-lead">{project.materialsIntro}</p>
            <dl className="mt-10">
              {project.materials.map(({ name, use }) => (
                <div
                  key={name}
                  className="grid gap-x-6 border-t border-linia py-4 last:border-b sm:grid-cols-[2fr_3fr] md:max-lg:grid-cols-1"
                >
                  <dt className="font-medium">{name}</dt>
                  <dd className="text-lupek">{use}</dd>
                </div>
              ))}
            </dl>
          </div>
          {project.detail && (
            <GalleryPhoto
              photo={project.detail}
              sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 31vw"
              className="col-span-full mt-6 md:col-span-3 md:mt-0 lg:col-span-4 lg:row-start-2"
            />
          )}
        </section>

        <section aria-label="Galeria" className="shell grid-forma">
          {project.gallery.map((photo) => {
            const { className, ratio, sizes } = placements[photo.placement];
            return (
              <GalleryPhoto
                key={photo.src}
                photo={photo}
                sizes={sizes}
                ratio={ratio}
                className={`col-span-full row-span-2 mb-12 grid grid-rows-subgrid last:mb-0 ${className}`}
              />
            );
          })}
        </section>

        <p className="shell pt-12 type-note text-lupek lg:pt-20">
          Projekt koncepcyjny. Budynek nie istnieje, zdjęcia wygenerowano
          z użyciem AI.
        </p>
      </article>

      <nav
        aria-label="Kolejny projekt"
        className="on-ground mt-20 bg-ziemia text-mgla lg:mt-32"
      >
        <Link
          href={`/projekty/${next.slug}`}
          className="group grid md:grid-cols-2"
        >
          <div className="order-2 shell flex flex-col justify-end py-12 md:order-1 md:pb-16">
            <p className="text-porost">Kolejny projekt</p>
            <p className="mt-2 type-section decoration-1 underline-offset-[0.15em] group-hover:underline">
              {next.name}
            </p>
            <p className="mt-3 text-porost">
              {next.location}, {next.year}
            </p>
          </div>
          <div className="order-1 md:order-2">
            <Photograph
              photo={next.cover}
              sizes="(max-width: 767px) 100vw, 50vw"
              ratio="aspect-[3/2]"
              alt=""
              className="transition-transform duration-700 ease-forma group-hover:scale-[1.025]"
            />
          </div>
        </Link>
      </nav>
    </GalleryProvider>
  );
}
