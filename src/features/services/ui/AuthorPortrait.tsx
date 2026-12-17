'use client';

import { useState, type JSX } from 'react';

interface AuthorPortraitProps {
  readonly src?: string;
  readonly name: string;
  readonly initials: string;
}

export default function AuthorPortrait({ src, name, initials }: AuthorPortraitProps): JSX.Element {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(src) && !imageFailed;

  if (showImage) {
    return (
      <span className="w-14 h-14 rounded-full overflow-hidden border border-primary-container/40 bg-surface-container-high shrink-0 block">
        <img
          src={src}
          alt={`Retrato de ${name}`}
          width={56}
          height={56}
          onError={() => setImageFailed(true)}
          className="w-full h-full object-cover object-center origin-center scale-140"
        />
      </span>
    );
  }

  return (
    <span
      aria-label={`Iniciales de ${name}`}
      className="w-14 h-14 rounded-full border border-primary-container/40 bg-surface-container-high text-primary font-serif text-lg font-medium inline-flex items-center justify-center shrink-0 select-none"
    >
      {initials}
    </span>
  );
}
