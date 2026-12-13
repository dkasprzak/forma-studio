import { ConsultationForm } from '@/components/forms/consultation-form';
import { PageIntro } from '@/components/ui/page-intro';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Konsultacja: opowiedz nam o inwestycji',
  description:
    'Formularz w pięciu krokach: rodzaj projektu, inwestycja, preferencje, kontakt i podsumowanie do skopiowania. Asystent przygotuje z odpowiedzi brief.',
  path: '/konsultacja',
});

export default function ConsultationPage() {
  return (
    <>
      <PageIntro title="Konsultacja">
        <p>
          Odpowiedz na pytania o inwestycji. Po trzech krokach Asystent
          inwestora przygotuje z nich brief, tematy do rozmowy z architektem i
          listę dokumentów.
        </p>
      </PageIntro>
      <noscript>
        <p className="shell pb-12">
          Formularz wymaga włączonej obsługi JavaScriptu w przeglądarce.
        </p>
      </noscript>
      <div className="pb-24 lg:pb-44">
        <ConsultationForm />
      </div>
    </>
  );
}
