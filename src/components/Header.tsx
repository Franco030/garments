import { Phone } from 'lucide-react';
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from '../data/services';

export function Header() {
  return (
    <header className="max-w-6xl mx-auto px-gutter-lg pt-gutter-md pb-gutter-sm md:pt-gutter-lg md:pb-gutter-md">
      <div className="flex items-center justify-between gap-gutter-sm md:gap-gutter-lg border-b border-light-outline-variant pb-gutter-sm md:pb-gutter-md">
        <a
          href="#top"
          className="font-headline text-title-md md:text-headline-md text-light-on-surface whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
        >
          <span className="md:hidden">Fer&apos;s Taller</span>
          <span className="hidden md:inline">Fer&apos;s Taller y Ayuda en Casa</span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-gutter-lg shrink-0"
        >
          <a
            href="#sewing"
            className="font-body text-label-lg text-light-on-surface-variant hover:text-light-on-surface hover:underline underline-offset-4 transition-colors duration-100 ease-out whitespace-nowrap shrink-0"
          >
            Costura y arreglos
          </a>
          <a
            href="#apartment"
            className="font-body text-label-lg text-light-on-surface-variant hover:text-light-on-surface hover:underline underline-offset-4 transition-colors duration-100 ease-out whitespace-nowrap shrink-0"
          >
            Trabajos en casa
          </a>
          <a
            href="#request-form"
            className="font-body text-label-lg text-light-on-surface-variant hover:text-light-on-surface hover:underline underline-offset-4 transition-colors duration-100 ease-out whitespace-nowrap shrink-0"
          >
            Solicitar un trabajo
          </a>
        </nav>

        <a
          href={CONTACT_PHONE_HREF}
          className="inline-flex items-center justify-center gap-gutter-xs md:gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-md py-2 md:px-gutter-lg md:py-3 font-body text-label-sm md:text-label-lg transition-colors duration-100 ease-out hover:bg-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
        >
          <Phone className="w-3.5 h-3.5 md:w-[18px] md:h-[18px]" aria-hidden="true" />
          <span className="tabular-nums">{CONTACT_PHONE_DISPLAY}</span>
        </a>
      </div>
    </header>
  );
}
