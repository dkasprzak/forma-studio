import { Suspense } from 'react';
import {
  FilterableProjectGrid,
  ProjectGrid,
} from '@/components/projects/project-grid';
import { ContactGround } from '@/components/sections/contact-ground';
import { PageIntro } from '@/components/ui/page-intro';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Projekty domów, wnętrz i adaptacji',
  description:
    'Sześć koncepcyjnych realizacji FORMA Studio: domy na Podhalu i Orawie, mieszkanie w Krakowie, pawilon usługowy i stodoła zamieniona w dom.',
  path: '/projekty',
});

export default function ProjectsPage() {
  return (
    <>
      <PageIntro title="Projekty">
        <p>
          Domy, wnętrza, pawilon i stodoła. Przy każdym projekcie opisujemy, co
          zastaliśmy na miejscu i jak to wpłynęło na budynek.
        </p>
      </PageIntro>
      <Suspense fallback={<ProjectGrid />}>
        <FilterableProjectGrid />
      </Suspense>
      <div className="h-10 lg:h-20" />
      <ContactGround />
    </>
  );
}
