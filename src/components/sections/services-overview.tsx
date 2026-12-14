'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { Service } from '@/data/services';
import { coverWidth } from '@/lib/cover-sizes';

/**
 * Wide screens: pointing at or focusing a service changes the photograph.
 * Narrow screens: a native accordion shows the same photograph and summary.
 */
export function ServicesOverview({
  services,
}: {
  services: readonly Service[];
}) {
  const [activeId, setActiveId] = useState(services[0]?.id);

  return (
    <section aria-labelledby="services-title" className="bg-wapien">
      <div className="shell section-gap">
        <h2 id="services-title" className="type-section">
          Oferta
        </h2>

        <div className="mt-16 hidden lg:grid lg:grid-cols-12 lg:gap-x-6">
          <ul className="col-span-7">
            {services.map((service) => {
              return (
                <li
                  key={service.id}
                  className="border-t border-linia last:border-b"
                >
                  <Link
                    href={`/oferta#${service.id}`}
                    onMouseEnter={() => setActiveId(service.id)}
                    onFocus={() => setActiveId(service.id)}
                    className="block py-6"
                  >
                    <span
                      className={`block type-item transition-colors duration-300 ease-forma ${
                        service.id === activeId ? '' : 'text-lupek'
                      }`}
                    >
                      {service.name}
                    </span>
                    <span className="mt-2 block max-w-[46ch] type-note text-lupek">
                      {service.summary}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="relative col-span-4 col-start-9 aspect-[3/4] overflow-hidden">
            {services.map((service) => (
              <Image
                key={service.id}
                src={service.photo.src}
                alt=""
                fill
                sizes={`(max-width: 1023px) 1px, ${coverWidth(service.photo, 3 / 4, 30)}`}
                className={`object-cover transition-opacity duration-350 ease-forma ${
                  service.id === activeId ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
          </div>
        </div>

        <ul className="mt-8 lg:hidden">
          {services.map((service) => (
            <li
              key={service.id}
              className="border-t border-linia last:border-b"
            >
              <details name="oferta" className="group">
                <summary className="flex min-h-16 items-center gap-4 py-3">
                  <span className="grow text-xl leading-snug">
                    {service.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative size-4 shrink-0 before:absolute before:top-[7px] before:h-0.5 before:w-4 before:bg-ziemia after:absolute after:left-[7px] after:h-4 after:w-0.5 after:bg-ziemia group-open:after:hidden"
                  />
                </summary>
                <div className="grid gap-4 pb-8 sm:grid-cols-2 sm:gap-6">
                  <Image
                    src={service.photo.src}
                    alt=""
                    width={service.photo.width}
                    height={service.photo.height}
                    sizes="(max-width: 639px) 92vw, 46vw"
                    className="aspect-[3/2] w-full object-cover"
                  />
                  <div>
                    <p>{service.summary}</p>
                    <Link
                      href={`/oferta#${service.id}`}
                      className="mt-2 inline-block py-3 font-medium link-line"
                    >
                      Zakres usługi
                    </Link>
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
