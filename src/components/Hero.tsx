import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF, DESIGN_IMAGES } from '../data/services';
import { ServiceImage } from './ServiceImage';

interface HeroProps {
  onRequestClick: () => void;
}

export function Hero({ onRequestClick }: HeroProps) {
  return (
    <section
      id="top"
      className="max-w-6xl mx-auto px-gutter-lg pt-gutter-lg pb-gutter-md md:pt-gutter-xl md:pb-gutter-lg"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
        <div className="md:col-span-6 flex flex-col items-start gap-gutter-md md:gap-gutter-lg">
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Tu ropa arreglada,
            <br />
            tu casa en orden.
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Costura de barrio y ayuda práctica en tu casa, de una sola persona de confianza. Desde
            acortar pantalones, arreglar cierres y convertir vestidos en playeras hasta colgar
            repisas y hacer pequeñas reparaciones.
          </p>
          <div className="w-full md:w-auto flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center gap-gutter-sm md:gap-gutter-md md:pt-gutter-xs">
            <a
              href="#request-form"
              onClick={(e) => {
                e.preventDefault();
                onRequestClick();
              }}
              className="w-full md:w-auto inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-3 font-body text-label-lg transition-colors duration-100 ease-out hover:bg-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
            >
              Solicitar un trabajo
            </a>
            <a
              href={CONTACT_PHONE_HREF}
              className="w-full md:w-auto inline-flex items-center justify-center gap-gutter-xs rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-gutter-lg py-3 font-body text-label-lg transition-colors duration-100 ease-out hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
            >
              <span>Llama o escribe al {CONTACT_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-6">
          <figure className="flex flex-col gap-gutter-xs">
            <ServiceImage
              src={DESIGN_IMAGES.heroStudio.src}
              fallbackSrc={DESIGN_IMAGES.heroStudio.fallbackSrc}
              alt={DESIGN_IMAGES.heroStudio.alt}
              className="w-full aspect-[3/2] object-cover rounded-none"
              fallbackBgClass="bg-wash-butter"
            />
            <figcaption className="font-body text-label-sm text-light-on-surface-variant">
              <span className="md:hidden">Atendemos Monclova y Frontera, Coahuila.</span>
              <span className="hidden md:inline">
                Recolección, entrega o ayuda a domicilio en Monclova y Frontera, Coahuila.
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
