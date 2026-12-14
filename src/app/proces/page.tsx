import { ContactGround } from '@/components/sections/contact-ground';
import { PageIntro } from '@/components/ui/page-intro';
import { Photograph } from '@/components/ui/photograph';
import { processStages } from '@/data/process';
import { getProject } from '@/data/projects';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Proces projektowy w pięciu etapach',
  description:
    'Od wizyty na działce do nadzoru na budowie. Przy każdym etapie: co robimy, czego potrzebujemy od ciebie i jaki dokument dostajesz.',
  path: '/proces',
});

export default function ProcessPage() {
  const joint = getProject('pawilon-uslugowy')?.companion;

  return (
    <>
      <PageIntro title="Proces">
        <p>
          Pięć etapów, każdy zakończony dokumentem. Przy każdym piszemy, co
          robimy i czego potrzebujemy od ciebie.
        </p>
      </PageIntro>

      <ol className="shell">
        {processStages.map((stage) => (
          <li
            key={stage.number}
            className="grid-forma gap-y-8 border-t border-linia py-14 lg:py-24"
          >
            <span
              aria-hidden="true"
              className="hidden tabular type-title text-mech md:col-span-1 md:block lg:col-span-2"
            >
              {stage.number}
            </span>
            <div className="col-span-full md:col-span-5 lg:col-span-5">
              <h2 className="type-section">
                <span
                  aria-hidden="true"
                  className="mr-4 tabular text-mech md:hidden"
                >
                  {stage.number}
                </span>
                {stage.name}
              </h2>
              <div className="mt-6 grid max-w-[56ch] gap-5 lg:mt-8">
                {stage.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <dl className="col-span-full grid content-start gap-6 md:col-span-5 md:col-start-2 md:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:grid-cols-1 lg:pt-2">
              <div>
                <dt className="font-medium">Od ciebie</dt>
                <dd className="mt-1 text-lupek">{stage.fromInvestor}</dd>
              </div>
              <div>
                <dt className="font-medium">Dostajesz</dt>
                <dd className="mt-1 text-lupek">{stage.outcome}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>

      <section
        aria-labelledby="pause-title"
        className="mt-8 bg-wapien lg:mt-16"
      >
        <div className="grid md:grid-cols-2">
          {joint && (
            <Photograph
              photo={joint}
              ratio="aspect-[4/5] min-h-full w-full lg:aspect-square"
              sizes="(max-width: 767px) 100vw, 50vw"
            />
          )}
          <div className="shell flex flex-col justify-end py-14 lg:py-20">
            <h2 id="pause-title" className="type-section">
              Możesz zatrzymać się po każdym etapie
            </h2>
            <div className="mt-8 grid max-w-[52ch] gap-5">
              <p>
                Po koncepcji czasem okazuje się, że dom może być mniejszy. Po
                analizie działki bywa, że lepiej poszukać innej. Wtedy kończymy
                na tym, co już powstało.
              </p>
              <p>
                Dokumenty z zamkniętych etapów zostają u ciebie. Możesz do nich
                wrócić za rok.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="h-16 lg:h-28" />
      <ContactGround />
    </>
  );
}
