'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/data/site';

interface NavLinksProps {
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
}

export function NavLinks({
  className,
  linkClassName = '',
  onNavigate,
}: NavLinksProps) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {navigation.map(({ href, label }) => {
        const isCurrent = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={isCurrent ? 'page' : undefined}
              onClick={onNavigate}
              className={`block decoration-1 underline-offset-[0.4em] hover:underline aria-[current=page]:underline aria-[current=page]:decoration-2 ${linkClassName}`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
