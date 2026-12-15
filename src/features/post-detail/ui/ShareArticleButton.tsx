'use client';

import { Check, Share2, AlertCircle } from 'lucide-react';
import type { JSX } from 'react';
import { useCopyFeedback } from './useCopyFeedback';

interface ShareArticleButtonProps {
  canonicalUrl: string;
}

export default function ShareArticleButton({ canonicalUrl }: ShareArticleButtonProps): JSX.Element {
  const { status, copyText } = useCopyFeedback();

  const handleShare = (): void => {
    const targetUrl =
      typeof window !== 'undefined' && window.location?.href ? window.location.href : canonicalUrl;
    void copyText(targetUrl);
  };

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container-high border border-outline-variant/50 text-on-surface-variant hover:text-primary hover:border-primary/40 font-mono text-xs tracking-wide transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {status === 'copied' ? (
          <Check className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
        ) : status === 'error' ? (
          <AlertCircle className="w-3.5 h-3.5 text-tertiary shrink-0" aria-hidden="true" />
        ) : (
          <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        )}
        <span aria-live="polite">
          {status === 'copied'
            ? '¡Enlace copiado!'
            : status === 'error'
              ? 'No se pudo copiar automáticamente'
              : 'Compartir'}
        </span>
      </button>
    </div>
  );
}
