import { APARTMENT_SERVICES, DESIGN_IMAGES, JobOptionId } from '../data/services';
import { ServiceImage } from './ServiceImage';

interface ApartmentSectionProps {
  onSelectJob: (job: JobOptionId) => void;
}

export function ApartmentSection({ onSelectJob }: ApartmentSectionProps) {
  return (
    <section id="apartment" className="bg-light-surface-container py-gutter-xl md:py-section">
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-lg md:gap-0">
        <div className="border-t border-light-outline-variant pt-gutter-md md:pt-gutter-lg md:mb-gutter-xl flex items-baseline justify-between gap-4">
          <span className="font-body text-label-sm uppercase text-light-on-surface-variant">
            02 · Ayuda en casa y departamento
          </span>
          <span className="font-body text-label-sm text-light-on-surface-variant text-right">
            <span className="md:hidden">Herramientas incluidas</span>
            <span className="hidden md:inline">Herramientas incluidas · Tarifas claras y fijas</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-x-gutter-xl md:gap-y-gutter-lg items-center">
          <div className="md:col-span-7 md:col-start-6 md:row-start-1 flex flex-col items-start gap-gutter-md md:gap-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Trabajos en casa
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Pequeñas tareas en tu departamento que no necesitan un gran contratista, solo a alguien
              confiable que llegue a tiempo y con las herramientas correctas.
            </p>
          </div>

          <div className="md:col-span-5 md:col-start-1 md:row-start-1 md:row-span-2 self-center">
            <figure className="flex flex-col gap-gutter-xs">
              <ServiceImage
                src={DESIGN_IMAGES.apartmentCorner.src}
                fallbackSrc={DESIGN_IMAGES.apartmentCorner.fallbackSrc}
                alt={DESIGN_IMAGES.apartmentCorner.alt}
                className="w-full aspect-[3/2] object-cover rounded-none"
                fallbackBgClass="bg-wash-mint"
              />
              <figcaption className="hidden md:block font-body text-label-sm text-light-on-surface-variant">
                Trabajo limpio y amigable para inquilinos, sin dejar polvo ni daños en las paredes.
              </figcaption>
            </figure>
          </div>

          <div className="md:col-span-7 md:col-start-6 md:row-start-2 flex flex-col items-start gap-gutter-lg">
            <div className="w-full flex flex-col border-t border-light-outline-variant">
              {APARTMENT_SERVICES.map((service) => (
                <button
                  key={service.title}
                  type="button"
                  onClick={() => onSelectJob(service.jobOption)}
                  className="group w-full text-left py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm md:gap-gutter-md transition-colors duration-100 ease-out hover:bg-light-surface-container-high/70 px-1 -mx-1 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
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
              onClick={() => onSelectJob('Armado de muebles')}
              className="w-full md:w-auto inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-3 font-body text-label-lg transition-colors duration-100 ease-out hover:bg-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
            >
              Solicitar trabajo en casa
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
