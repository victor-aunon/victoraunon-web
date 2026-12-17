'use client';

import { useState, type JSX } from 'react';
import type { AuthorProfile } from '../domain/postDetailTypes';

interface AuthorAvatarProps {
  author: AuthorProfile;
}

export default function AuthorAvatar({ author }: AuthorAvatarProps): JSX.Element {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(author.avatarUrl) && !imageFailed;

  if (showImage) {
    return (
      <span className="w-11 h-11 rounded-full overflow-hidden border border-primary-container/40 bg-surface-container-high shrink-0 block">
        <img
          src={author.avatarUrl}
          alt={`Retrato de ${author.name}`}
          width={44}
          height={44}
          onError={() => setImageFailed(true)}
          className="w-full h-full object-cover object-center origin-center scale-140"
        />
      </span>
    );
  }

  return (
    <span
      aria-label={`Iniciales de ${author.name}`}
      className="w-11 h-11 rounded-full border border-primary-container/40 bg-surface-container-high text-primary font-serif text-sm font-medium inline-flex items-center justify-center shrink-0 select-none"
    >
      {author.initials}
    </span>
  );
}
