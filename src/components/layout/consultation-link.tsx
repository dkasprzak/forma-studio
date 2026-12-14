'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** The main action of the site, visible in the header on every width. */
export function ConsultationLink() {
  const isCurrent = usePathname() === '/konsultacja';

  return (
    <Link
      href="/konsultacja"
      aria-current={isCurrent ? 'page' : undefined}
      className="flex min-h-12 items-center bg-ziemia px-2 font-medium text-mgla transition-colors duration-200 ease-forma hover:bg-mech aria-[current=page]:bg-mech min-[360px]:px-3 md:px-4 lg:px-6"
    >
      Konsultacja
    </Link>
  );
}
