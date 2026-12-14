import Link from 'next/link';
import { ConsultationLink } from '@/components/layout/consultation-link';
import { MobileMenu } from '@/components/layout/mobile-menu';
import { NavLinks } from '@/components/layout/nav-links';
import { Logo } from '@/components/ui/logo';

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="shell flex items-center justify-between py-5 lg:py-8">
        <Link
          href="/"
          className="-my-2 block py-2"
          aria-label="FORMA Studio, strona główna"
        >
          <Logo className="h-8 w-auto lg:h-10" />
        </Link>
        <div className="flex items-center gap-1 md:gap-7 lg:gap-11">
          <nav aria-label="Główna" className="hidden md:block">
            <NavLinks className="flex gap-6 lg:gap-11" linkClassName="py-3" />
          </nav>
          <ConsultationLink />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
