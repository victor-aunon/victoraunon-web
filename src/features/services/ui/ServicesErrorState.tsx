'use client';

import Link from 'next/link';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import type { JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';

interface ServicesErrorStateProps {
  readonly onRetry?: () => void;
}

export default function ServicesErrorState({ onRetry }: ServicesErrorStateProps): JSX.Element {
  const { pathFor } = useI18n();
  return (
    <section
      role="alert"
      aria-labelledby="services-error-heading"
      className="rounded-xl bg-surface-container-low border border-outline-variant/40 p-8 sm:p-12 my-8 flex flex-col items-start gap-6 max-w-2xl mx-auto"
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/40 text-tertiary font-mono text-xs">
        <AlertTriangle className="w-4 h-4" aria-hidden="true" />
        <span>Estado del Atelier · Servicio temporalmente degradado</span>
      </div>

      <h1
        id="services-error-heading"
        className="font-serif text-3xl sm:text-4xl text-on-surface font-normal leading-tight"
      >
        No hemos podido cargar el tarifario en este momento.
      </h1>

      <p className="font-sans text-base text-on-surface-variant leading-relaxed">
        El catálogo de modalidades no está disponible temporalmente. Puedes reintentar la carga o
        escribir directamente a través del formulario de contacto para consultar disponibilidad y
        propuestas.
      </p>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-mono text-xs font-medium hover:bg-primary transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Reintentar carga</span>
          </button>
        ) : null}

        <Link
          href={pathFor('contact')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-high border border-outline-variant/50 text-on-surface hover:border-primary/50 hover:text-primary font-mono text-xs transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span>Ir a contacto directo</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
