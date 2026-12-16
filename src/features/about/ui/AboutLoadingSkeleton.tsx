import type { JSX } from 'react';

export default function AboutLoadingSkeleton(): JSX.Element {
  return (
    <div
      aria-busy="true"
      aria-label="Cargando vista Sobre mí"
      className="w-full max-w-6xl mx-auto px-5 md:px-12 py-12 space-y-12 animate-pulse motion-reduce:animate-none"
    >
      <div className="space-y-4">
        <div className="h-4 w-56 rounded bg-surface-container-high" />
        <div className="h-14 w-3/4 rounded bg-surface-container-high" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-4">
          <div className="h-24 rounded-lg bg-surface-container-low" />
          <div className="h-20 rounded-lg bg-surface-container-low" />
          <div className="h-20 rounded-lg bg-surface-container-low" />
        </div>
        <div className="lg:col-span-5">
          <div className="aspect-4/5 rounded-xl bg-surface-container-low border border-outline-variant/20" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-outline-variant/20">
        <div className="h-48 rounded-xl bg-surface-container-low" />
        <div className="h-48 rounded-xl bg-surface-container-low" />
      </div>
    </div>
  );
}
