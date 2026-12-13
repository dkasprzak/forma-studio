import { getCategoryNames } from '@/data/projects';
import type { Project } from '@/types/project';

interface ProjectCaptionProps {
  project: Project;
  className?: string;
  as?: 'h2' | 'h3';
}

export function ProjectCaption({
  project,
  className = '',
  as: Heading = 'h3',
}: ProjectCaptionProps) {
  return (
    <div className={className}>
      <Heading className="type-item decoration-1 underline-offset-[0.18em] group-hover:underline">
        {project.name}
      </Heading>
      <p className="mt-2 type-note text-lupek">
        {getCategoryNames(project)}
        <br />
        {project.location}, {project.year}
      </p>
    </div>
  );
}
