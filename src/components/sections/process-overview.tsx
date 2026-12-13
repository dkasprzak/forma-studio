import Link from 'next/link';
import { processStages } from '@/data/process';

/** Each stage starts one column further right, like steps cut into a slope. */
const steps = [
  'lg:col-start-1',
  'lg:col-start-2',
  'lg:col-start-3',
  'lg:col-start-4',
  'lg:col-start-5',
];

export function ProcessOverview() {
  return (
    <section aria-labelledby="process-title" className="section-gap">
      <div className="shell">
        <div className="grid-forma items-end gap-y-6">
          <h2
            id="process-title"
            className="col-span-full type-section lg:col-span-6"
          >
            Od pierwszej wizyty na działce do odbioru
          </h2>
          <p className="col-span-full max-w-[46ch] text-lupek md:col-span-4 lg:col-span-5 lg:col-start-8">
            Pięć etapów. Po każdym dostajesz gotowy dokument i możesz
            zdecydować, czy idziemy dalej.
          </p>
        </div>
        <ol className="mt-14 lg:mt-24">
          {processStages.map((stage, index) => (
            <li key={stage.number} className="grid-forma">
              <div
                className={`col-span-full grid gap-x-6 gap-y-2 border-t-2 border-ziemia pt-4 pb-10 lg:col-span-8 lg:grid-cols-[2.5rem_1fr_1fr] lg:pb-14 ${steps[index]}`}
              >
                <span
                  aria-hidden="true"
                  className="hidden tabular text-lupek lg:block"
                >
                  {stage.number}
                </span>
                <h3 className="type-item">{stage.name}</h3>
                <p className="max-w-[46ch] text-lupek">{stage.summary}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link
          href="/proces"
          className="inline-block py-2 font-medium link-line"
        >
          Przebieg współpracy krok po kroku
        </Link>
      </div>
    </section>
  );
}
