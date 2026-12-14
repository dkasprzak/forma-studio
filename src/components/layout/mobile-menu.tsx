'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { NavLinks } from '@/components/layout/nav-links';
import { Logo } from '@/components/ui/logo';
import { site } from '@/data/site';

const iconButton = '-mr-3 flex size-12 items-center justify-center';

/** Both icons share one size, so the button stays put when the menu opens. */
function MenuIcon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  // A menu left open while the window grows would cover the desktop navigation.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        aria-label="Menu"
        className={iconButton}
      >
        <MenuIcon path="M0 5H24M0 12H24M0 19H24" />
      </button>
      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="menu-panel on-ground fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ziemia text-mgla"
      >
        <div className="shell flex min-h-full flex-col py-5">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={close}
              aria-label="FORMA Studio, strona główna"
              className="-my-2 block py-2"
            >
              <Logo className="h-8 w-auto" />
            </Link>
            <button
              type="button"
              onClick={close}
              aria-label="Zamknij menu"
              className={iconButton}
            >
              <MenuIcon path="M3 3L21 21M21 3L3 21" />
            </button>
          </div>
          <nav aria-label="Menu mobilne" className="mt-auto pt-12">
            <NavLinks
              onNavigate={close}
              linkClassName="py-2 text-[2.75rem] leading-tight tracking-tight"
            />
          </nav>
          <div className="mt-10 grid gap-1 border-t border-porost/40 pt-5 pb-3">
            <Link
              href="/konsultacja"
              onClick={close}
              className="py-3 link-line"
            >
              Opowiedz nam o inwestycji
            </Link>
            <a href={`mailto:${site.email}`} className="py-3 text-porost">
              {site.email}
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
