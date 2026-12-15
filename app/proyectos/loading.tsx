import type { JSX } from 'react';

export default function ProyectosLoading(): JSX.Element {
  return (
    <div
      aria-busy="true"
      aria-label="Cargando índice de proyectos"
      className="flex flex-col gap-12 animate-pulse motion-reduce:animate-none"
    >
      <div className="flex flex-col gap-6 pb-12 border-b border-outline-variant/30">
        <div className="h-4 w-64 rounded bg-surface-container-high" />
        <div className="h-14 w-full max-w-3xl rounded bg-surface-container-high" />
        <div className="h-6 w-full max-w-2xl rounded bg-surface-container-low" />
        <div className="flex flex-wrap gap-3 pt-2">
          <div className="h-9 w-44 rounded-lg bg-surface-container-high" />
          <div className="h-9 w-48 rounded-lg bg-surface-container-low" />
          <div className="h-9 w-40 rounded-lg bg-surface-container-low" />
        </div>
      </div>

      <div className="flex flex-col gap-8">
        <div className="h-96 w-full rounded-xl bg-surface-container-low" />
        <div className="h-96 w-full rounded-xl bg-surface-container-low" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="h-52 rounded-xl bg-surface-container-low" />
        <div className="h-52 rounded-xl bg-surface-container-low" />
        <div className="h-52 rounded-xl bg-surface-container-low" />
        <div className="h-52 rounded-xl bg-surface-container-low" />
      </div>
    </div>
  );
}
