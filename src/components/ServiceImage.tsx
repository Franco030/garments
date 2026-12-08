import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ServiceImageProps {
  src: string;
  /** Imagen alternativa (p. ej. una ilustración SVG local) si la foto no carga. */
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackBgClass?: string;
}

export function ServiceImage({
  src,
  fallbackSrc,
  alt,
  className = 'w-full aspect-[3/2] object-cover',
  fallbackBgClass = 'bg-wash-butter',
}: ServiceImageProps) {
  // 0 = foto principal, 1 = SVG de respaldo, 2 = recuadro con texto
  const [stage, setStage] = useState(0);

  const handleError = () => {
    setStage((prev) => (prev === 0 && fallbackSrc ? 1 : 2));
  };

  if (stage === 2) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} ${fallbackBgClass} border border-light-outline-variant flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center`}
      >
        <ImageOff className="w-6 h-6 text-light-on-surface-variant" aria-hidden="true" />
        <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
          {alt}
        </p>
      </div>
    );
  }

  return (
    <img
      key={stage}
      src={stage === 1 && fallbackSrc ? fallbackSrc : src}
      alt={alt}
      loading="eager"
      onError={handleError}
      className={`${className} ${fallbackBgClass}`}
    />
  );
}
