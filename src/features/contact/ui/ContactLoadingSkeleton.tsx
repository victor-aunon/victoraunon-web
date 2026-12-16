import type { JSX } from 'react';

export default function ContactLoadingSkeleton(): JSX.Element {
  return (
    <div
      aria-busy="true"
      aria-label="Cargando página de contacto"
      className="w-full max-w-6xl mx-auto px-5 md:px-12 py-12 sm:py-16 flex flex-col gap-12 animate-pulse motion-reduce:animate-none"
    >
      <div className="flex flex-col gap-4 pb-10 border-b border-outline-variant/40">
        <div className="h-4 w-36 rounded bg-surface-container-high" />
        <div className="h-12 w-3/4 rounded bg-surface-container-high" />
        <div className="h-6 w-2/3 rounded bg-surface-container" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7 rounded-xl bg-surface-container-low border border-outline-variant/40 p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-wrap gap-2">
            <div className="h-9 w-28 rounded-lg bg-surface-container-high" />
            <div className="h-9 w-28 rounded-lg bg-surface-container-high" />
            <div className="h-9 w-24 rounded-lg bg-surface-container-high" />
            <div className="h-9 w-24 rounded-lg bg-surface-container-high" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="h-12 rounded-lg bg-surface-container" />
            <div className="h-12 rounded-lg bg-surface-container" />
          </div>
          <div className="h-36 rounded-lg bg-surface-container" />
          <div className="h-11 w-40 rounded-lg bg-surface-container-high" />
        </div>

        <div className="lg:col-span-5 rounded-xl bg-surface-container border border-outline-variant/40 p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-surface-container-high shrink-0" />
            <div className="flex flex-col gap-2 flex-1">
              <div className="h-3 w-28 rounded bg-surface-container-high" />
              <div className="h-6 w-48 rounded bg-surface-container-high" />
            </div>
          </div>
          <div className="h-16 rounded-lg bg-surface-container-low" />
          <div className="h-12 rounded-lg bg-surface-container-high" />
          <div className="h-12 rounded-lg bg-surface-container-high" />
        </div>
      </div>
    </div>
  );
}
