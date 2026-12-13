import Link from 'next/link';
import type { ReactNode } from 'react';

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  tone?: 'ground' | 'mist';
}

export const buttonBase =
  'inline-flex min-h-13 items-center justify-center px-7 py-3 text-center font-medium transition-colors duration-200 ease-forma';

const tones = {
  ground: 'bg-ziemia text-mgla hover:bg-mech',
  mist: 'bg-mgla text-ziemia hover:bg-porost',
};

export function ButtonLink({
  href,
  children,
  tone = 'ground',
}: ButtonLinkProps) {
  return (
    <Link href={href} className={`${buttonBase} ${tones[tone]}`}>
      {children}
    </Link>
  );
}
