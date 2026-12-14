import Link from 'next/link';
import { Logo } from '@/components/ui/logo';
import { navigation, site } from '@/data/site';

const linkClass =
  'flex min-h-12 items-center underline-offset-[0.3em] hover:underline';

export function SiteFooter() {
  return (
    <footer className="on-ground bg-ziemia text-mgla">
      <div className="shell grid-forma gap-y-12 pt-16 pb-10 lg:pt-24">
        <div className="col-span-full lg:col-span-5">
          <Logo className="h-auto w-full max-w-72 lg:max-w-96" />
        </div>
        <nav
          aria-label="Stopka"
          className="col-span-full md:col-span-3 lg:col-span-2 lg:col-start-7"
        >
          <ul>
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-span-full md:col-span-3 lg:col-span-4 lg:col-start-9">
          <ul>
            <li>
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </li>
            <li>
              <Link href="/konsultacja" className={linkClass}>
                Konsultacja i Asystent inwestora
              </Link>
            </li>
            <li>
              <Link href="/polityka-prywatnosci" className={linkClass}>
                Polityka prywatności
              </Link>
            </li>
          </ul>
          <p className="mt-4 text-porost">{site.region}</p>
        </div>
        <p className="col-span-full border-t border-porost/30 pt-6 type-note text-porost">
          {site.conceptNote}
        </p>
      </div>
    </footer>
  );
}
