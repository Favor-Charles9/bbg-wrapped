import { useState } from 'react';
import { PhotoPlaceholder } from './PhotoPlaceholder';

interface SmartImageProps {
  src?: string;
  alt: string;
  aspect?: string;
  className?: string;
  placeholderClassName?: string;
}

export function SmartImage({
  src,
  alt,
  aspect = 'aspect-[4/5]',
  className = '',
  placeholderClassName = '',
}: SmartImageProps) {
  const [errored, setErrored] = useState(!src);

  if (errored || !src) {
    return (
      <PhotoPlaceholder
        alt={alt}
        aspect={aspect}
        className={placeholderClassName}
      />
    );
  }

  return (
    <div className={`${aspect} w-full overflow-hidden bg-cream-deep`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setErrored(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
}
