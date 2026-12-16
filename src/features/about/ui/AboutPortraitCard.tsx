'use client';

import { useState, type JSX } from 'react';
import type { AboutPortrait } from '../domain/aboutTypes';

interface AboutPortraitCardProps {
  readonly portrait: AboutPortrait;
}

export default function AboutPortraitCard({ portrait }: AboutPortraitCardProps): JSX.Element {
  const [hasError, setHasError] = useState(portrait.src.trim().length === 0);

  return (
    <figure className="flex flex-col gap-4 atelier-status-settle">
      <div className="atelier-hover-shell relative group p-2 rounded-xl bg-surface-container-low border border-outline-variant/30 shadow-xl transition-colors duration-300 hover:border-primary-container/40">
        <div
          aria-hidden="true"
          className="absolute -inset-1 bg-gradient-to-tr from-primary/10 via-transparent to-secondary/10 rounded-xl blur-lg opacity-40 group-hover:opacity-75 transition-opacity pointer-events-none"
        />
        <div className="relative overflow-hidden rounded-lg aspect-4/5 bg-surface-container-highest">
          {hasError ? (
            <div
              role="img"
              aria-label={portrait.alt}
              className="atelier-card-fallback w-full h-full flex flex-col items-center justify-center px-6 text-center gap-3"
            >
              <span className="font-serif text-5xl text-primary-container font-normal tracking-tight">
                VA
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-outline">
                {portrait.caption}
              </span>
            </div>
          ) : (
            <img
              src={portrait.src}
              alt={portrait.alt}
              onError={() => setHasError(true)}
              className="w-full h-full object-cover object-top grayscale-15 contrast-105 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          )}

          <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-surface/85 backdrop-blur-md border border-outline-variant/40 flex items-center gap-1.5 shadow-sm">
            <span className="font-mono text-xs tracking-widest text-primary-container font-medium">
              {portrait.monogram}
            </span>
          </div>
        </div>
      </div>

      <figcaption className="px-2 flex items-center justify-between gap-3 font-mono text-xs text-outline">
        <span className="italic font-serif text-sm text-on-surface-variant">
          {portrait.caption}
        </span>
      </figcaption>
    </figure>
  );
}
