import Link from 'next/link';
import { ArrowLeft, BookOpen } from 'lucide-react';
import type { JSX } from 'react';

export default function PostNotFound(): JSX.Element {
  return (
    <div className="atelier-ambient-glow min-h-screen pt-32 pb-24 px-5 md:px-12">
      <div className="max-w-2xl mx-auto rounded-2xl bg-surface-container-low border border-outline-variant/40 p-8 md:p-12 text-center">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-high border border-primary-container/35 text-primary mb-6">
          <BookOpen className="w-5 h-5" aria-hidden="true" />
        </span>
        <p className="font-mono text-xs uppercase tracking-widest text-outline mb-3">
          Error 404 · Cuaderno no encontrado
        </p>
        <h1 className="font-serif text-3xl md:text-4xl text-on-surface mb-4">
          Este ensayo no existe o cambió de ubicación
        </h1>
        <p className="font-sans text-base text-on-surface-variant leading-relaxed mb-8">
          No hemos encontrado ningún artículo publicado con esa dirección. Puedes volver al catálogo
          completo para explorar los ensayos y guías técnicas disponibles.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-high border border-primary-container/40 text-primary hover:bg-surface-bright hover:border-primary/60 font-mono text-xs tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Volver a todos los artículos</span>
        </Link>
      </div>
    </div>
  );
}
