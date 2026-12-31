'use client';

import { AlertCircle, Check, Share2 } from 'lucide-react';
import { useState, type JSX } from 'react';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import { useCopyFeedback } from './useCopyFeedback';

interface ShareArticleButtonProps {
  readonly canonicalUrl: string;
  readonly title: string;
  readonly text?: string;
  readonly locale?: Locale;
}

function isAbortError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'name' in error &&
    (error as { name?: unknown }).name === 'AbortError'
  );
}

export default function ShareArticleButton({
  canonicalUrl,
  title,
  text,
  locale = DEFAULT_LOCALE,
}: ShareArticleButtonProps): JSX.Element {
  const { status: copyStatus, copyText } = useCopyFeedback();
  const [shareError, setShareError] = useState(false);
  const isEn = locale === 'en';

  const handleShare = async (): Promise<void> => {
    setShareError(false);
    const targetUrl =
      typeof window !== 'undefined' && window.location?.href ? window.location.href : canonicalUrl;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title,
          ...(text ? { text } : {}),
          url: targetUrl,
        });
      } catch (error) {
        if (!isAbortError(error)) {
          setShareError(true);
        }
      }
      return;
    }

    await copyText(targetUrl);
  };

  const hasError = shareError || copyStatus === 'error';
  const label =
    copyStatus === 'copied'
      ? isEn
        ? 'Link copied!'
        : '¡Enlace copiado!'
      : hasError
        ? isEn
          ? 'Could not share automatically'
          : 'No se pudo compartir automáticamente'
        : isEn
          ? 'Share'
          : 'Compartir';

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={() => {
          void handleShare();
        }}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container-high border border-outline-variant/50 text-on-surface-variant hover:text-primary hover:border-primary/40 font-mono text-xs tracking-wide transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {copyStatus === 'copied' ? (
          <Check className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
        ) : hasError ? (
          <AlertCircle className="w-3.5 h-3.5 text-tertiary shrink-0" aria-hidden="true" />
        ) : (
          <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        )}
        <span aria-live="polite">{label}</span>
      </button>
    </div>
  );
}
