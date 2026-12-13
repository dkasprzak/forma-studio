import Link from 'next/link';
import { processStages } from '@/data/process';

/** The heading stays in view on the left while the stages pass on the right. */
export function ProcessOverview() {
  return (
    <section aria-labelledby="process-title" className="section-gap">
      <div className="shell grid-forma gap-y-12">
        <div className="col-span-full lg:col-span-5">
          <div className="lg:sticky lg:top-10">
            <h2 id="process-title" className="type-section">
              Od pierwszej wizyty na działce do odbioru
            </h2>
            <p className="mt-6 max-w-[40ch] text-lupek">
              Pięć etapów. Po każdym dostajesz gotowy dokument i możesz
              zdecydować, czy idziemy dalej.
            </p>
            <Link
              href="/proces"
              className="mt-6 inline-block py-2 font-medium link-line"
            >
              Przebieg współpracy krok po kroku
            </Link>
          </div>
        </div>
        <ol className="col-span-full lg:col-span-6 lg:col-start-7">
          {processStages.map((stage) => (
            <li
              key={stage.number}
              className="grid grid-cols-[2.5rem_1fr] items-baseline border-t-2 border-ziemia pt-4 pb-10 last:pb-0 lg:grid-cols-[4.5rem_1fr] lg:pb-14"
            >
              <span aria-hidden="true" className="tabular text-lupek">
                {stage.number}
              </span>
              <div>
                <h3 className="type-item">{stage.name}</h3>
                <p className="mt-2 max-w-[52ch] text-lupek">{stage.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
