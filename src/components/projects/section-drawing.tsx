import type { Project } from '@/types/project';

/** Simplified architectural section: heavy cut lines, thin lines beyond, solid ground. */
export function SectionDrawing({ project }: { project: Project }) {
  const { ground, cut, beyond, level, description } = project.drawing;
  const outline = ground.map(([x, y]) => `${x},${y}`).join(' ');
  const [levelX, levelY] = level;

  return (
    <figure>
      <div className="overflow-hidden">
        <svg
          viewBox="0 0 1200 420"
          role="img"
          aria-label={description}
          className="-ml-[35%] block w-[170%] max-w-none md:ml-0 md:w-full"
        >
          <path
            d={beyond}
            className="fill-none stroke-lupek"
            strokeWidth={1.2}
          />
          <path
            d={cut}
            className="fill-none stroke-ziemia"
            strokeWidth={5}
            strokeLinejoin="miter"
          />
          <polygon
            points={`${outline} 1200,420 0,420`}
            className="fill-ziemia"
          />
          <path
            d={`M${levelX} ${levelY - 3}l-7 -11h14zM${levelX - 7} ${levelY - 14}h34`}
            className="fill-none stroke-ziemia"
            strokeWidth={1.5}
          />
        </svg>
      </div>
      <figcaption className="shell mt-4 flex flex-wrap justify-between gap-x-8 gap-y-1 type-note text-lupek">
        <span>{description}</span>
        <span className="tabular">±0,00 = {project.elevation} m n.p.m.</span>
      </figcaption>
    </figure>
  );
}
