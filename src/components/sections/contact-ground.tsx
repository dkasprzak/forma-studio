import { ButtonLink } from '@/components/ui/button-link';

/** The page ends below the terrain line. The footer continues the same ground. */
export function ContactGround() {
  return (
    <section aria-labelledby="contact-title" className="on-ground">
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="-mb-px block h-[16vw] max-h-72 w-full fill-ziemia"
        aria-hidden="true"
      >
        <polygon points="0,26 130,40 290,96 420,104 600,150 790,138 960,178 1180,186 1440,214 1440,220 0,220" />
      </svg>
      <div className="bg-ziemia text-mgla">
        <div className="shell grid-forma items-end gap-y-8 pt-6 pb-20 lg:pb-36">
          <h2
            id="contact-title"
            className="col-span-full type-title lg:col-span-8"
          >
            Planujesz budowę lub przebudowę?
          </h2>
          <div className="col-span-full md:col-span-4 lg:col-span-4">
            <p className="mb-8 max-w-[42ch] text-porost">
              Na początek wystarczy kilka odpowiedzi o działce, powierzchni i
              terminie. Jeśli czegoś jeszcze nie wiesz, zostaw puste pole.
              Asystent inwestora ułoży z odpowiedzi brief na pierwsze spotkanie.
            </p>
            <ButtonLink href="/konsultacja" tone="mist">
              Opowiedz nam o inwestycji
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
