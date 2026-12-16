'use client';

import { AlertCircle, Check, Link2, Share2 } from 'lucide-react';
import type { JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';
import type { SocialSharePlatform, SocialShareTarget } from '../domain/postDetailTypes';
import { useCopyFeedback } from './useCopyFeedback';

interface SocialShareBarProps {
  targets: readonly SocialShareTarget[];
  canonicalUrl: string;
}

function renderPlatformIcon(platform: SocialSharePlatform): JSX.Element {
  switch (platform) {
    case 'x':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-3.5 h-3.5 shrink-0"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-3.5 h-3.5 shrink-0"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-3.5 h-3.5 shrink-0"
          aria-hidden="true"
        >
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9z" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
      );
    case 'telegram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-3.5 h-3.5 shrink-0"
          aria-hidden="true"
        >
          <path d="m21.5 3.5-18 7.5 6.5 2.5L18.5 7l-6.5 8.5v5l3.5-3.5 4 3z" />
        </svg>
      );
  }
}

const SHARE_COPY = {
  es: {
    ariaLabel: 'Compartir este ensayo en redes sociales',
    title: '¿Te resultó útil este ensayo?',
    subtitle: 'Compártelo con tu equipo o en tus redes.',
    copied: '¡Enlace copiado!',
    error: 'No se pudo copiar automáticamente',
    idle: 'Copiar enlace',
  },
  en: {
    ariaLabel: 'Share this essay on social networks',
    title: 'Found this essay useful?',
    subtitle: 'Share it with your team or on your networks.',
    copied: 'Link copied!',
    error: 'Could not copy automatically',
    idle: 'Copy link',
  },
} as const;

export default function SocialShareBar({
  targets,
  canonicalUrl,
}: SocialShareBarProps): JSX.Element {
  const { locale } = useI18n();
  const copy = SHARE_COPY[locale];
  const { status, copyText } = useCopyFeedback();

  const handleCopyLink = (): void => {
    const targetUrl =
      typeof window !== 'undefined' && window.location?.href ? window.location.href : canonicalUrl;
    void copyText(targetUrl);
  };

  return (
    <section
      aria-label={copy.ariaLabel}
      className="mt-14 pt-8 border-t border-outline-variant/35 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5"
    >
      <div className="flex items-start sm:items-center gap-3">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface-container-high border border-primary-container/30 text-primary shrink-0">
          <Share2 className="w-4 h-4" aria-hidden="true" />
        </span>
        <div>
          <p className="font-serif text-lg text-on-surface leading-snug">{copy.title}</p>
          <p className="font-sans text-xs text-on-surface-variant">{copy.subtitle}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {targets.map((target) => (
          <a
            key={target.platform}
            href={target.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={target.label}
            className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container-high border border-outline-variant/50 text-on-surface-variant hover:text-primary hover:bg-surface-bright hover:border-primary/40 font-mono text-xs tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {renderPlatformIcon(target.platform)}
            <span>{target.shortLabel}</span>
          </a>
        ))}

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container-high border border-outline-variant/50 text-on-surface-variant hover:text-primary hover:bg-surface-bright hover:border-primary/40 font-mono text-xs tracking-wide transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {status === 'copied' ? (
            <Check className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
          ) : status === 'error' ? (
            <AlertCircle className="w-3.5 h-3.5 text-tertiary shrink-0" aria-hidden="true" />
          ) : (
            <Link2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          )}
          <span aria-live="polite">{copy[status]}</span>
        </button>
      </div>
    </section>
  );
}
