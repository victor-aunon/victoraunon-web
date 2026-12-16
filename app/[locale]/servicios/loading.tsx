import type { JSX } from 'react';

export default function ServicesLoading(): JSX.Element {
  return (
    <div
      aria-busy="true"
      aria-label="Cargando servicios y tarifas"
      className="flex flex-col gap-14 py-4 animate-pulse motion-reduce:animate-none"
    >
      <div className="flex flex-col gap-8 pb-14 border-b border-outline-variant/30">
        <div className="h-4 w-72 rounded bg-surface-container-high" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="h-12 w-full max-w-2xl rounded bg-surface-container-high" />
            <div className="h-12 w-3/4 rounded bg-surface-container-high" />
            <div className="h-20 w-full max-w-xl rounded bg-surface-container" />
          </div>
          <div className="lg:col-span-4 h-48 rounded-xl bg-surface-container-low border border-outline-variant/30" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-56 rounded-xl bg-surface-container-low border border-outline-variant/30" />
        <div className="h-56 rounded-xl bg-surface-container-low border border-outline-variant/30" />
        <div className="h-56 rounded-xl bg-surface-container-low border border-outline-variant/30" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="h-96 rounded-xl bg-surface-container-low border border-outline-variant/30" />
        <div className="h-96 rounded-xl bg-surface-container-high border border-primary/30" />
        <div className="h-96 rounded-xl bg-surface-container-low border border-outline-variant/30" />
        <div className="h-96 rounded-xl bg-surface-container-low border border-outline-variant/30" />
      </div>
    </div>
  );
}
