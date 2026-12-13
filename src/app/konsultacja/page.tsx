import { ButtonLink } from '@/components/ui/button-link';
import { PageIntro } from '@/components/ui/page-intro';
import { consultationSteps } from '@/data/consultation';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Konsultacja: o co zapytamy',
  description:
    'Pięć kroków formularza konsultacji: rodzaj projektu, inwestycja, preferencje, kontakt i podsumowanie, które możesz skopiować.',
  path: '/konsultacja',
});

export default function ConsultationPage() {
  return (
    <>
      <PageIntro title="Konsultacja">
        <p>
          Formularz jest w przygotowaniu. Poniżej możesz sprawdzić, o co
          zapytamy, i zebrać informacje wcześniej.
        </p>
      </PageIntro>

      <div className="shell grid-forma gap-y-12 pb-24 lg:pb-44">
        <ol className="col-span-full">
          {consultationSteps.map(({ name, text }, index) => (
            <li
              key={name}
              className="grid-forma items-baseline gap-y-1 border-t border-linia py-6 last:border-b lg:py-8"
            >
              <h2 className="col-span-full type-item md:col-span-3 lg:col-span-6">
                <span
                  aria-hidden="true"
                  className="mr-5 inline-block w-5 tabular text-lupek"
                >
                  {index + 1}
                </span>
                {name}
              </h2>
              <p className="col-span-full text-lupek md:col-span-3 lg:col-span-6">
                {text}
              </p>
            </li>
          ))}
        </ol>
        <div className="col-span-full lg:col-span-6 lg:col-start-7">
          <p className="mb-8 max-w-[52ch]">
            Pól, na które nie znasz odpowiedzi, nie trzeba będzie wypełniać.
          </p>
          <ButtonLink href="/proces">Zobacz przebieg współpracy</ButtonLink>
        </div>
      </div>
    </>
  );
}
