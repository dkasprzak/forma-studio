'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { buttonBase } from '@/components/ui/button-link';
import { PageIntro } from '@/components/ui/page-intro';

interface ErrorPageProps {
  error: unknown;
  retry: () => void;
}

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <PageIntro title="Strona się nie wczytała">
        <p>
          Wystąpił błąd po naszej stronie. Spróbuj wczytać ją jeszcze raz albo
          wróć na stronę główną.
        </p>
      </PageIntro>
      <div className="shell flex flex-wrap items-center gap-x-8 gap-y-4 pb-32 lg:pb-56">
        <button
          type="button"
          onClick={retry}
          className={`${buttonBase} bg-ziemia text-mgla hover:bg-mech`}
        >
          Wczytaj ponownie
        </button>
        <Link href="/" className="py-3 font-medium link-line">
          Strona główna
        </Link>
      </div>
    </>
  );
}
