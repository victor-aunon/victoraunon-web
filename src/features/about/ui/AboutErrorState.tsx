'use client';

import Link from 'next/link';
import type { JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';

interface AboutErrorStateProps {
  readonly onRetry?: () => void;
}

export default function AboutErrorState({ onRetry }: AboutErrorStateProps): JSX.Element {
  const { pathFor } = useI18n();
  return (
    <section
      role="alert"
      aria-labelledby="about-error-heading"
      className="w-full max-w-3xl mx-auto px-5 md:px-12 py-24"
    >
      <div className="p-8 md:p-10 rounded-xl bg-surface-container-low border border-outline-variant/40 space-y-6">
        <span className="font-mono text-xs uppercase tracking-widest text-primary-container block">
          Estado temporalmente no disponible
        </span>

        <h1
          id="about-error-heading"
          className="font-serif text-3xl md:text-4xl text-on-surface font-normal tracking-tight"
        >
          No se ha podido cargar la página Sobre mí.
        </h1>

        <p className="font-sans text-base text-on-surface-variant leading-relaxed">
          Ha ocurrido un problema al preparar el contenido biográfico. Puedes intentarlo de nuevo o
          escribirme directamente desde la página de contacto.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="atelier-pressable px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-sans text-sm font-semibold transition-colors"
            >
              Reintentar
            </button>
          ) : (
            <Link
              href={pathFor('about')}
              className="atelier-pressable px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-sans text-sm font-semibold transition-colors"
            >
              Reintentar
            </Link>
          )}

          <Link
            href={pathFor('contact')}
            className="px-5 py-2.5 rounded-lg bg-surface-container-high border border-outline-variant/50 text-on-surface hover:text-primary font-sans text-sm font-medium transition-colors"
          >
            Ir a contacto
          </Link>
        </div>
      </div>
    </section>
  );
}
