'use client';

import Link from 'next/link';
import { AlertTriangle, ArrowLeft, RotateCcw } from 'lucide-react';
import type { JSX } from 'react';

interface PostErrorProps {
  reset: () => void;
}

export default function PostError({ reset }: PostErrorProps): JSX.Element {
  return (
    <div className="atelier-ambient-glow min-h-screen pt-32 pb-24 px-5 md:px-12">
      <div
        role="alert"
        className="max-w-2xl mx-auto rounded-2xl bg-surface-container-low border border-outline-variant/40 p-8 md:p-12 text-center"
      >
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-high border border-tertiary/40 text-tertiary mb-6">
          <AlertTriangle className="w-5 h-5" aria-hidden="true" />
        </span>
        <p className="font-mono text-xs uppercase tracking-widest text-outline mb-3">
          Lectura interrumpida
        </p>
        <h1 className="font-serif text-3xl md:text-4xl text-on-surface mb-4">
          No pudimos cargar este artículo ahora mismo
        </h1>
        <p className="font-sans text-base text-on-surface-variant leading-relaxed mb-8">
          Ha ocurrido un problema temporal al leer el contenido editorial. Puedes reintentar la
          carga o volver al listado principal de artículos.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-mono text-xs font-medium tracking-wide transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reintentar</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-high border border-outline-variant/50 text-on-surface-variant hover:text-primary hover:border-primary/40 font-mono text-xs tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver a todos los artículos</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
