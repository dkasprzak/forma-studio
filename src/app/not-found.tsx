import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ui/button-link';
import { PageIntro } from '@/components/ui/page-intro';

export const metadata: Metadata = { title: 'Nie ma takiej strony' };

export default function NotFound() {
  return (
    <>
      <PageIntro title="Nie ma takiej strony">
        <p>
          Adres jest błędny albo strona została przeniesiona. Sprawdź adres lub
          przejdź do listy projektów.
        </p>
      </PageIntro>
      <div className="shell flex flex-wrap items-center gap-x-8 gap-y-4 pb-32 lg:pb-56">
        <ButtonLink href="/projekty">Zobacz projekty</ButtonLink>
        <ButtonLink href="/">Strona główna</ButtonLink>
      </div>
    </>
  );
}
