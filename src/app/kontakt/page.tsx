import { ContactGround } from '@/components/sections/contact-ground';
import { PageIntro } from '@/components/ui/page-intro';
import { site } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Kontakt',
  description:
    'Dane kontaktowe FORMA Studio są demonstracyjne, bo pracownia jest projektem koncepcyjnym. Zobacz też, o co pytamy w formularzu konsultacji.',
  path: '/kontakt',
});

export default function ContactPage() {
  return (
    <>
      <PageIntro title="Kontakt">
        <p>
          Dane na tej stronie są demonstracyjne. FORMA Studio nie istnieje, więc
          na wiadomość nikt nie odpisze.
        </p>
      </PageIntro>

      <dl className="shell pb-16 lg:pb-28">
        <div className="grid-forma gap-y-2 border-t-2 border-ziemia py-8 lg:py-12">
          <dt className="col-span-full lg:col-span-3">E-mail</dt>
          <dd className="col-span-full lg:col-span-9">
            <a
              href={`mailto:${site.email}`}
              className="inline-block py-3 text-[clamp(1.25rem,0.2rem+4.4vw,3.75rem)] leading-tight tracking-tight link-line"
            >
              {site.email}
            </a>
            <p className="mt-3 max-w-[52ch] text-lupek">
              Domena .example jest zarezerwowana dla przykładów i nie odbiera
              poczty.
            </p>
          </dd>
        </div>
        <div className="grid-forma gap-y-2 border-t border-linia py-8 lg:py-12">
          <dt className="col-span-full lg:col-span-3">Gdzie pracujemy</dt>
          <dd className="col-span-full lg:col-span-9">
            <p className="type-section">{site.region}</p>
            <p className="mt-3 max-w-[52ch] text-lupek">
              Pierwsze spotkanie jest zawsze na działce albo w budynku, którego
              dotyczy projekt.
            </p>
          </dd>
        </div>
      </dl>

      <ContactGround />
    </>
  );
}
