import Link from 'next/link';
import { Photograph } from '@/components/ui/photograph';
import { getProject } from '@/data/projects';

const principles = [
  {
    term: 'Krajobraz',
    text: 'Najpierw sprawdzamy, skąd budynek widać i co widać z niego. Czasem lepiej obniżyć go o metr, niż poszerzyć okno.',
  },
  {
    term: 'Światło naturalne',
    text: 'Układ pomieszczeń wynika z pory dnia, o której się z nich korzysta. Kuchnia na wschód, pokój dzienny na popołudnie, jeśli działka na to pozwala.',
  },
  {
    term: 'Materiały',
    text: 'Wybieramy takie, które można naprawić i które dobrze się starzeją: drewno, kamień, beton, wapno. Zwykle trzy w jednym budynku.',
  },
  {
    term: 'Funkcjonalność',
    text: 'Pytamy o zakupy, rowery, psa i mokre buty. Od tych odpowiedzi zależy więcej niż od stylu elewacji.',
  },
  {
    term: 'Lokalny kontekst',
    text: 'Stare domy w okolicy mówią, jak radzić sobie ze śniegiem i wiatrem. Uczymy się z nich, ale ich nie udajemy.',
  },
];

export function Approach() {
  const detail = getProject('dom-na-zboczu')?.gallery[1];
  if (!detail) return null;

  return (
    <section aria-labelledby="approach-title" className="section-gap">
      <div className="shell grid-forma gap-y-12">
        <div className="col-span-full md:col-span-3 lg:col-span-5">
          <figure className="photo-reveal lg:sticky lg:top-10">
            <Photograph
              photo={detail}
              sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 40vw"
            />
            <figcaption className="mt-3 type-note text-lupek">
              Dom na zboczu. {detail.caption}
            </figcaption>
          </figure>
        </div>
        <div className="col-span-full md:col-span-3 lg:col-span-6 lg:col-start-7">
          <h2 id="approach-title" className="type-section">
            Budynek zostaje na miejscu na długo. Dlatego od miejsca zaczynamy.
          </h2>
          <dl className="mt-12 grid gap-8 lg:mt-20 lg:gap-10">
            {principles.map(({ term, text }) => (
              <div
                key={term}
                className="lg:grid lg:grid-cols-[11rem_1fr] lg:gap-6"
              >
                <dt className="font-medium">{term}</dt>
                <dd className="mt-1 max-w-[52ch] text-lupek lg:mt-0">{text}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/studio"
            className="mt-12 inline-block py-2 font-medium link-line"
          >
            Jak pracujemy
          </Link>
        </div>
      </div>
    </section>
  );
}
