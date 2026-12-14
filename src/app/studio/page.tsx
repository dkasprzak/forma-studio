import Link from 'next/link';
import { ContactGround } from '@/components/sections/contact-ground';
import { PageIntro } from '@/components/ui/page-intro';
import { Photograph } from '@/components/ui/photograph';
import { boundaries, studioPhotos, workshopNotes } from '@/data/studio';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Studio i sposób pracy',
  description:
    'Jak pracuje FORMA Studio: makieta terenu przed elewacją, próbki oglądane na dworze i jedna koncepcja zamiast trzech wariantów.',
  path: '/studio',
  image: studioPhotos.workshop,
});

export default function StudioPage() {
  const { model, samples } = workshopNotes;

  return (
    <>
      <PageIntro title="Studio">
        <p>
          Projektujemy domy, wnętrza i niewielkie budynki usługowe w Małopolsce,
          na Podhalu i Orawie. Zanim narysujemy ściany, budujemy z tektury
          działkę.
        </p>
      </PageIntro>

      <Photograph
        photo={studioPhotos.workshop}
        sizes="(max-width: 767px) 160vw, 100vw"
        ratio="aspect-[4/5] md:aspect-[16/9] md:max-h-[85svh] md:w-full"
        priority
      />

      <section
        aria-labelledby="model-title"
        className="shell grid-forma items-start gap-y-10 pt-24 lg:pt-44"
      >
        <div className="col-span-full md:col-span-3 lg:col-span-5">
          <h2 id="model-title" className="type-section">
            {model.title}
          </h2>
          <div className="mt-8 grid max-w-[52ch] gap-5">
            {model.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="photo-reveal col-span-full md:col-span-3 lg:col-span-6 lg:col-start-7">
          <Photograph
            photo={studioPhotos.model}
            sizes="(max-width: 767px) 92vw, 46vw"
          />
        </div>
      </section>

      <section
        aria-labelledby="samples-title"
        className="shell grid-forma gap-y-10 py-24 lg:py-44"
      >
        <figure className="photo-reveal order-last col-span-full lg:order-none lg:col-span-7">
          <Photograph
            photo={studioPhotos.samples}
            sizes="(max-width: 1023px) 92vw, 54vw"
          />
          <figcaption className="mt-3 type-note text-lupek">
            {studioPhotos.samples.caption}
          </figcaption>
        </figure>
        <div className="col-span-full lg:col-span-4 lg:col-start-9">
          <h2 id="samples-title" className="type-section">
            {samples.title}
          </h2>
          <div className="mt-8 grid max-w-[52ch] gap-5">
            {samples.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="boundaries-title" className="bg-wapien">
        <div className="shell section-gap">
          <h2 id="boundaries-title" className="type-section">
            Czego od nas nie dostaniesz
          </h2>
          <dl className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:mt-20 lg:gap-y-20">
            {boundaries.map(({ term, text }) => (
              <div key={term} className="border-t-2 border-ziemia pt-5">
                <dt className="type-item">{term}</dt>
                <dd className="mt-3 max-w-[48ch] text-lupek">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        aria-labelledby="concept-title"
        className="shell grid-forma gap-y-8 pt-24 pb-16 lg:pt-44 lg:pb-28"
      >
        <h2
          id="concept-title"
          className="col-span-full type-section lg:col-span-6"
        >
          Tej pracowni nie ma
        </h2>
        <div className="col-span-full max-w-[58ch] lg:col-span-6 lg:col-start-7">
          <p className="type-lead">
            FORMA Studio to marka wymyślona na potrzeby portfolio. Nie ma
            zespołu, siedziby ani klientów, dlatego nie znajdziesz tu nazwisk,
            nagród i opinii.
          </p>
          <p className="mt-6 text-lupek">
            Sześć realizacji to projekty koncepcyjne. Zdjęcia budynków i
            pracowni wygenerowano z użyciem AI.
          </p>
          <Link
            href="/projekty"
            className="mt-6 inline-block py-3 font-medium link-line"
          >
            Zobacz projekty
          </Link>
        </div>
      </section>

      <ContactGround />
    </>
  );
}
