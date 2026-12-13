import Link from 'next/link';
import { ContactGround } from '@/components/sections/contact-ground';
import { PageIntro } from '@/components/ui/page-intro';
import { Photograph } from '@/components/ui/photograph';
import { getProject } from '@/data/projects';
import { services } from '@/data/services';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Oferta: domy, wnętrza, adaptacje i konsultacje',
  description:
    'Pięć usług FORMA Studio z zakresem prac i opisem tego, co dostajesz na końcu. Od konsultacji przed zakupem działki po nadzór autorski.',
  path: '/oferta',
});

export default function OfferPage() {
  return (
    <>
      <PageIntro title="Oferta">
        <p>
          Przy każdej usłudze piszemy, co wchodzi w jej zakres i co masz w ręku,
          kiedy kończymy.
        </p>
      </PageIntro>

      <div className="shell pb-10 lg:pb-20">
        {services.map((service) => {
          const project = getProject(service.projectSlug);
          return (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`${service.id}-title`}
              className="grid-forma scroll-mt-0 gap-y-8 border-t-2 border-ziemia pt-6 pb-20 lg:pb-32"
            >
              <div className="col-span-full lg:col-span-5">
                <p aria-hidden="true" className="tabular text-lupek">
                  {service.number}
                </p>
                <h2
                  id={`${service.id}-title`}
                  className="mt-3 type-section lg:mt-6"
                >
                  {service.name}
                </h2>
                <p className="mt-6 max-w-[40ch] type-lead text-lupek">
                  {service.summary}
                </p>
              </div>
              <div className="col-span-full md:col-span-3 lg:col-span-4">
                <h3 className="font-medium">Zakres</h3>
                <ul className="mt-3">
                  {service.scope.map((item) => (
                    <li key={item} className="border-t border-linia py-3">
                      {item}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8 font-medium">Co dostajesz</h3>
                <p className="mt-3">{service.result}</p>
              </div>
              <div className="col-span-full md:col-span-3">
                <Photograph
                  photo={service.photo}
                  ratio="aspect-[3/2] md:aspect-[3/4]"
                  sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 23vw"
                />
                {project && (
                  <Link
                    href={`/projekty/${project.slug}`}
                    className="inline-block py-3 type-note link-line"
                  >
                    Projekt: {project.name}
                  </Link>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <ContactGround />
    </>
  );
}
