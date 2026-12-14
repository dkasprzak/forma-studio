import { PageIntro } from '@/components/ui/page-intro';
import { privacySections } from '@/data/privacy';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Polityka prywatności',
  description:
    'Co dzieje się z danymi na stronie FORMA Studio: co zostaje w przeglądarce, a co trafia do asystenta.',
  path: '/polityka-prywatnosci',
});

export default function PrivacyPage() {
  return (
    <>
      <PageIntro title="Polityka prywatności">
        <p>
          Danych kontaktowych z formularza nigdzie nie wysyłamy. Opis inwestycji
          wysyłasz tylko wtedy, gdy poprosisz asystenta o brief.
        </p>
      </PageIntro>
      <div className="shell pb-24 lg:pb-44">
        {privacySections.map(({ title, text }) => (
          <section
            key={title}
            className="grid-forma gap-y-4 border-t border-linia py-8 lg:py-12"
          >
            <h2 className="col-span-full type-item lg:col-span-6">{title}</h2>
            <div className="col-span-full grid max-w-[60ch] gap-5 lg:col-span-6">
              {text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
