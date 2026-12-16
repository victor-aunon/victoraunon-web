'use client';

import { AlertTriangle, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import type { JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';

interface ProjectsErrorStateProps {
  readonly onRetry?: () => void;
}

export default function ProjectsErrorState({ onRetry }: ProjectsErrorStateProps): JSX.Element {
  const { pathFor } = useI18n();
  return (
    <section
      aria-labelledby="projects-error-heading"
      className="max-w-2xl mx-auto py-20 px-6 text-center flex flex-col items-center gap-6"
    >
      <div className="w-12 h-12 rounded-xl bg-surface-container-high border border-outline-variant/40 flex items-center justify-center text-primary">
        <AlertTriangle className="w-6 h-6" aria-hidden="true" />
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-widest text-outline">
          Estado Editorial · Incidencia Temporal
        </span>
        <h1
          id="projects-error-heading"
          className="font-serif text-3xl sm:text-4xl text-on-surface font-normal"
        >
          No pudimos cargar el índice de proyectos
        </h1>
        <p className="font-sans text-base text-on-surface-variant leading-relaxed">
          Ha ocurrido un problema al leer el catálogo de artefactos del Atelier. Puedes reintentar
          la carga o escribirme directamente si necesitas consultar un caso concreto.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="atelier-pressable inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-sans text-sm font-medium transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reintentar carga</span>
          </button>
        ) : null}

        <Link
          href={pathFor('contact')}
          className="atelier-pressable inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-high border border-outline-variant/50 text-on-surface hover:border-primary/40 font-sans text-sm font-medium transition-colors"
        >
          Ir a contacto directo
        </Link>
      </div>
    </section>
  );
}
