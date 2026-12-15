'use client';

import { Lock } from 'lucide-react';
import { useState, type JSX } from 'react';
import type { EditorialImageVisualSpec } from '../domain/projectsTypes';

interface EditorialImageVisualProps {
  readonly spec: EditorialImageVisualSpec;
}

export default function EditorialImageVisual({ spec }: EditorialImageVisualProps): JSX.Element {
  const [hasError, setHasError] = useState(spec.imageSrc.trim().length === 0);

  return (
    <div className="relative w-full h-56 rounded-xl overflow-hidden bg-surface-container-lowest border border-outline-variant/25 flex items-center justify-center">
      {hasError ? (
        <div
          role="img"
          aria-label={spec.imageAlt}
          className="atelier-card-fallback w-full h-full flex flex-col items-center justify-center px-6 text-center gap-2"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            SQLite · Wasm · CRDT
          </span>
          <span className="font-serif text-2xl text-on-surface font-normal">
            {spec.fallbackTitle}
          </span>
          <span className="font-mono text-xs text-outline">
            Almacenamiento local determinista sin servidor
          </span>
        </div>
      ) : (
        <img
          src={spec.imageSrc}
          alt={spec.imageAlt}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-500 motion-reduce:hover:scale-100"
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent pointer-events-none"
      />

      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap justify-between items-center gap-2">
        <span className="font-mono text-xs text-on-surface px-2.5 py-1 rounded bg-surface/85 backdrop-blur-md border border-outline-variant/30">
          {spec.badgeLeft}
        </span>
        <span className="font-mono text-xs text-primary inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface/85 backdrop-blur-md border border-outline-variant/30">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{spec.badgeRight}</span>
        </span>
      </div>
    </div>
  );
}
