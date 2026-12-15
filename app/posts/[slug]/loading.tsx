import type { JSX } from 'react';

export default function PostLoading(): JSX.Element {
  return (
    <div
      aria-busy="true"
      aria-label="Cargando artículo"
      className="atelier-ambient-glow min-h-screen pt-28 pb-24 px-5 md:px-12"
    >
      <div className="max-w-6xl mx-auto animate-pulse">
        <div className="h-4 w-48 rounded bg-surface-container-high mb-8" />
        <div className="flex gap-3 mb-6">
          <div className="h-6 w-24 rounded-full bg-surface-container-high" />
          <div className="h-6 w-28 rounded bg-surface-container-low" />
        </div>
        <div className="h-12 w-full max-w-3xl rounded bg-surface-container-high mb-4" />
        <div className="h-12 w-2/3 max-w-xl rounded bg-surface-container-high mb-8" />
        <div className="h-20 w-full max-w-3xl rounded bg-surface-container-low mb-12" />
        <div className="h-64 w-full rounded-2xl bg-surface-container-low border border-outline-variant/30 mb-14" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="hidden lg:block lg:col-span-3 space-y-3">
            <div className="h-4 w-36 rounded bg-surface-container-high" />
            <div className="h-8 w-full rounded bg-surface-container-low" />
            <div className="h-8 w-full rounded bg-surface-container-low" />
            <div className="h-8 w-full rounded bg-surface-container-low" />
          </div>
          <div className="lg:col-span-9 space-y-5">
            <div className="h-8 w-1/2 rounded bg-surface-container-high" />
            <div className="h-4 w-full rounded bg-surface-container-low" />
            <div className="h-4 w-full rounded bg-surface-container-low" />
            <div className="h-4 w-5/6 rounded bg-surface-container-low" />
          </div>
        </div>
      </div>
    </div>
  );
}
