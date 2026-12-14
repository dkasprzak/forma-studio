import { Approach } from '@/components/sections/approach';
import { ContactGround } from '@/components/sections/contact-ground';
import { Hero } from '@/components/sections/hero';
import { ProcessOverview } from '@/components/sections/process-overview';
import { SelectedProjects } from '@/components/sections/selected-projects';
import { ServicesOverview } from '@/components/sections/services-overview';
import { TerrainSection } from '@/components/sections/terrain-section';
import { services } from '@/data/services';
import { pageMetadata } from '@/lib/metadata';

const title = 'FORMA Studio. Architektura i wnętrza w Małopolsce';

export const metadata = {
  ...pageMetadata({
    title,
    description:
      'Projektujemy domy, wnętrza, budynki usługowe i adaptacje w Małopolsce, na Podhalu i Orawie. Projekt koncepcyjny do portfolio.',
    path: '/',
  }),
  title: { absolute: title },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedProjects />
      <TerrainSection />
      <Approach />
      <ServicesOverview services={services} />
      <ProcessOverview />
      <ContactGround />
    </>
  );
}
