import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Flyxone Travel',
  fallbackIcon = 'public',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary via-primary-container to-secondary text-on-primary p-4 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-[32px] text-accent" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-headline text-sm font-semibold tracking-tight text-on-primary">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
