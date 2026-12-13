'use client';

import {
  AnimatePresence,
  domMax,
  LazyMotion,
  MotionConfig,
} from 'motion/react';
import * as m from 'motion/react-m';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  type Frame,
  fullFrame,
  narrowFrame,
  wideFrame,
} from '@/components/projects/frames';
import { ProjectCaption } from '@/components/projects/project-caption';
import { Photograph } from '@/components/ui/photograph';
import { categoryLabels, projects } from '@/data/projects';
import type { ProjectCategory } from '@/types/project';

type Filter = ProjectCategory | 'wszystkie';

const filters: ReadonlyArray<{ id: Filter; label: string }> = [
  { id: 'wszystkie', label: 'Wszystkie' },
  ...(Object.keys(categoryLabels) as ProjectCategory[]).map((id) => ({
    id,
    label: categoryLabels[id],
  })),
];

/** Rows alternate: wide and narrow, then narrow and wide. */
const frames = [wideFrame, narrowFrame, narrowFrame, wideFrame];

function getFrame(index: number, count: number): Frame {
  const isUnpaired = index === count - 1 && count % 2 === 1;
  return isUnpaired ? fullFrame : (frames[index % frames.length] ?? wideFrame);
}

function isFilter(value: string | null): value is Filter {
  return filters.some(({ id }) => id === value);
}

export function FilterableProjectGrid() {
  const router = useRouter();
  const pathname = usePathname();
  const param = useSearchParams().get('kategoria');
  const active: Filter = isFilter(param) ? param : 'wszystkie';

  const select = (filter: Filter) => {
    const query = filter === 'wszystkie' ? '' : `?kategoria=${filter}`;
    router.replace(`${pathname}${query}`, { scroll: false });
  };

  return <ProjectGrid active={active} onSelect={select} />;
}

interface ProjectGridProps {
  active?: Filter;
  onSelect?: (filter: Filter) => void;
}

export function ProjectGrid({
  active = 'wszystkie',
  onSelect,
}: ProjectGridProps) {
  const visible = projects.filter(
    ({ categories }) => active === 'wszystkie' || categories.includes(active),
  );

  return (
    <div className="shell">
      <div
        role="group"
        aria-label="Filtruj projekty według kategorii"
        className="flex flex-wrap gap-x-7 gap-y-1"
      >
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === active}
            onClick={() => onSelect?.(id)}
            className="min-h-12 border-b-2 border-transparent text-lupek transition-colors duration-200 hover:text-ziemia aria-pressed:border-mech aria-pressed:text-ziemia"
          >
            {label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        Liczba projektów: {visible.length}
      </p>

      <LazyMotion features={domMax} strict>
        <MotionConfig reducedMotion="user">
          <ul className="mt-10 grid-forma lg:mt-14">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project, index) => {
                const frame = getFrame(index, visible.length);
                return (
                  <m.li
                    key={project.slug}
                    layout="position"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 0.7, 0.2, 1] }}
                    className={`col-span-full row-span-2 mb-14 grid grid-rows-subgrid data-motion-pop-id:grid-rows-[1fr_auto] lg:mb-20 ${frame.span}`}
                  >
                    <Link
                      href={`/projekty/${project.slug}`}
                      className="group row-span-2 grid grid-rows-subgrid"
                    >
                      <Photograph
                        photo={
                          frame.upright ? project.companion : project.cover
                        }
                        ratio={frame.ratio}
                        sizes={frame.sizes}
                        priority={index === 0}
                        className="transition-transform duration-700 ease-forma group-hover:scale-[1.025]"
                      />
                      <ProjectCaption
                        project={project}
                        as="h2"
                        className="mt-5"
                      />
                    </Link>
                  </m.li>
                );
              })}
            </AnimatePresence>
          </ul>
        </MotionConfig>
      </LazyMotion>
    </div>
  );
}
