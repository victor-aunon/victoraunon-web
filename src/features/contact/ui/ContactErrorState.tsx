'use client';

import Link from 'next/link';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import type { JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';

interface ContactErrorStateProps {
  readonly onRetry?: () => void;
}

export default function ContactErrorState({ onRetry }: ContactErrorStateProps): JSX.Element {
  const { t, pathFor } = useI18n();
  const copy = t.contactPage;

  return (
    <section
      role="alert"
      aria-labelledby="contact-error-heading"
      className="w-full max-w-3xl mx-auto px-5 md:px-12 py-20"
    >
      <div className="rounded-xl bg-surface-container-low border border-outline-variant/40 p-8 sm:p-10 flex flex-col items-start gap-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/40 text-primary font-mono text-xs">
          <AlertTriangle className="w-4 h-4" aria-hidden="true" />
          <span>{copy.eyebrow}</span>
        </div>

        <h1
          id="contact-error-heading"
          className="font-serif text-3xl sm:text-4xl font-normal text-on-surface leading-tight"
        >
          {copy.errorTitle}
        </h1>

        <p className="font-sans text-base text-on-surface-variant leading-relaxed">
          {copy.errorDescription}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="atelier-pressable inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-mono text-xs font-medium tracking-wide cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>{copy.errorRetry}</span>
            </button>
          ) : (
            <Link
              href={pathFor('contact')}
              className="atelier-pressable inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-mono text-xs font-medium tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>{copy.errorRetry}</span>
            </Link>
          )}

          <a
            href="mailto:hola@victoraunon.com"
            className="atelier-pressable inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-high border border-outline-variant/40 text-on-surface hover:border-primary/50 hover:text-primary font-mono text-xs tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>hola@victoraunon.com</span>
          </a>
        </div>
      </div>
    </section>
  );
}
