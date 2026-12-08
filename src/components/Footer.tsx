import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from '../data/services';

export function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-gutter-lg py-gutter-lg md:py-gutter-xl border-t border-light-outline-variant flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-xs md:gap-gutter-md">
      <span className="font-headline text-title-md text-light-on-surface">
        Fer&apos;s Taller y Ayuda en Casa
      </span>
      <span className="font-body text-body-md text-light-on-surface-variant">
        Costura, arreglos y trabajos en casa ·{' '}
        <a
          href={CONTACT_PHONE_HREF}
          className="tabular-nums hover:text-light-on-surface hover:underline underline-offset-4"
        >
          {CONTACT_PHONE_DISPLAY}
        </a>
      </span>
    </footer>
  );
}
