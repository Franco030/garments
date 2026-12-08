import { DESIGN_IMAGES, JobOptionId, SEWING_SERVICES } from '../data/services';
import { ServiceImage } from './ServiceImage';

interface SewingSectionProps {
  onSelectJob: (job: JobOptionId) => void;
}

export function SewingSection({ onSelectJob }: SewingSectionProps) {
  return (
    <section
      id="sewing"
      className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-lg md:gap-0"
    >
      <div className="border-t border-light-outline-variant pt-gutter-md md:pt-gutter-lg md:mb-gutter-xl flex items-baseline justify-between gap-4">
        <span className="font-body text-label-sm uppercase text-light-on-surface-variant">
          01 · Ropa y costura
        </span>
        <span className="font-body text-label-sm text-light-on-surface-variant text-right">
          <span className="md:hidden">Entrega en 1–3 días</span>
          <span className="hidden md:inline">La mayoría de las prendas listas en 1–3 días</span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-x-gutter-xl md:gap-y-gutter-lg items-center">
        <div className="md:col-span-7 md:col-start-1 md:row-start-1 flex flex-col items-start gap-gutter-md md:gap-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Costura y arreglos
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Haz que la ropa que ya tienes te quede bien y dure más. Déjala en mi taller o
            coordina una recolección rápida en el lobby de tu edificio.
          </p>
        </div>

        <div className="md:col-span-5 md:col-start-8 md:row-start-1 md:row-span-2 self-center">
          <figure className="rounded-md bg-wash-blush overflow-hidden">
            <ServiceImage
              src={DESIGN_IMAGES.sewingStillLife.src}
              fallbackSrc={DESIGN_IMAGES.sewingStillLife.fallbackSrc}
              alt={DESIGN_IMAGES.sewingStillLife.alt}
              className="w-full aspect-[3/4] object-cover rounded-md"
              fallbackBgClass="bg-wash-blush"
            />
          </figure>
        </div>

        <div className="md:col-span-7 md:col-start-1 md:row-start-2 flex flex-col items-start gap-gutter-lg">
          <div className="w-full flex flex-col border-t border-light-outline-variant">
            {SEWING_SERVICES.map((service) => (
              <button
                key={service.title}
                type="button"
                onClick={() => onSelectJob(service.jobOption)}
                className="group w-full text-left py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm md:gap-gutter-md transition-colors duration-100 ease-out hover:bg-light-surface-container-low/70 px-1 -mx-1 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-title-md text-light-on-surface group-hover:underline underline-offset-4">
                    {service.title}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    {service.description}
                  </span>
                </div>
                <span className="font-body text-label-lg text-light-on-surface tabular-nums shrink-0">
                  {service.price}
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelectJob('Vestido a playera')}
            className="w-full md:w-auto inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-3 font-body text-label-lg transition-colors duration-100 ease-out hover:bg-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
          >
            Solicitar trabajo de costura
          </button>
        </div>
      </div>
    </section>
  );
}
