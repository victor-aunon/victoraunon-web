'use client';

import { ChevronDown, Cookie, X } from 'lucide-react';
import Link from 'next/link';
import { useState, type ChangeEvent, type JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';
import CookiesTable from './CookiesTable';

interface CookiePreferencesModalProps {
  readonly allowComments: boolean;
  readonly onCommentsChange: (event: ChangeEvent<HTMLInputElement>) => void;
  readonly onAcceptAll: () => void;
  readonly onAcceptRequired: () => void;
  readonly onSavePreferences: () => void;
  readonly onClose: () => void;
}

const MODAL_COPY = {
  es: {
    eyebrow: 'Privacidad & Consentimiento',
    title: 'Preferencias de cookies',
    closeAria: 'Cerrar preferencias de cookies',
    usagePrefix:
      'Aquí puedes elegir qué categorías de cookies permitir. Consulta los detalles completos en nuestra',
    policyLabel: 'Política de Cookies',
    requiredTitle: 'Cookies técnicas necesarias',
    requiredBadge: 'Siempre activas',
    requiredBody:
      'Permiten la navegación básica por el sitio web y recordar tus preferencias esenciales. El sitio no puede funcionar adecuadamente sin ellas, por lo que no requieren consentimiento.',
    commentsTitle: 'Cookies de comentarios (Disqus)',
    commentsToggleAria: 'Activar o desactivar cookies de comentarios de Disqus',
    commentsBody:
      'Permiten cargar el sistema de comentarios de Disqus en los artículos del blog. Son cookies de terceros y solo se instalan si activas esta categoría. La analítica del sitio (Umami) funciona sin cookies.',
    acceptAll: 'Aceptar todas',
    acceptRequired: 'Aceptar necesarias',
    savePrefs: 'Guardar preferencias',
  },
  en: {
    eyebrow: 'Privacy & Consent',
    title: 'Cookie preferences',
    closeAria: 'Close cookie preferences',
    usagePrefix: 'Choose which cookie categories you want to allow. Review the full details in our',
    policyLabel: 'Cookies Policy',
    requiredTitle: 'Essential technical cookies',
    requiredBadge: 'Always active',
    requiredBody:
      'Enable core navigation and remember essential preferences. The site cannot function properly without them, so they remain active and do not require consent.',
    commentsTitle: 'Comment cookies (Disqus)',
    commentsToggleAria: 'Toggle Disqus comment cookies',
    commentsBody:
      'Enable the third-party Disqus commenting widget on blog articles. They are only loaded if you enable this category. Site analytics (Umami) runs completely without cookies.',
    acceptAll: 'Accept all',
    acceptRequired: 'Accept essential only',
    savePrefs: 'Save preferences',
  },
} as const;

const BTN_PRIMARY =
  'atelier-pressable inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-mono text-xs font-medium tracking-wide transition-colors cursor-pointer';
const BTN_SECONDARY =
  'atelier-pressable inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-surface-container-high border border-outline-variant/50 text-on-surface-variant hover:text-primary hover:border-primary/40 font-mono text-xs tracking-wide transition-colors cursor-pointer';

export default function CookiePreferencesModal({
  allowComments,
  onCommentsChange,
  onAcceptAll,
  onAcceptRequired,
  onSavePreferences,
  onClose,
}: CookiePreferencesModalProps): JSX.Element {
  const { locale, pathFor } = useI18n();
  const copy = MODAL_COPY[locale];
  const cookiesHref = pathFor('cookies');
  const [openRequired, setOpenRequired] = useState(false);
  const [openComments, setOpenComments] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-preferences-title"
        className="w-full max-w-4xl max-h-full flex flex-col rounded-2xl bg-surface-container-low border border-outline-variant/45 shadow-2xl overflow-hidden"
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-outline-variant/30">
          <div className="flex flex-col gap-1">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
              <Cookie className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.eyebrow}</span>
            </span>
            <h2
              id="cookie-preferences-title"
              className="font-serif text-2xl sm:text-3xl text-on-surface font-normal"
            >
              {copy.title}
            </h2>
          </div>

          <button
            type="button"
            aria-label={copy.closeAria}
            onClick={onClose}
            className="inline-flex items-center justify-center p-2 rounded-lg bg-surface-container-high border border-outline-variant/40 text-on-surface-variant hover:text-primary hover:border-primary/40 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-5 overflow-y-auto space-y-4">
          <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
            {copy.usagePrefix}{' '}
            <Link
              href={cookiesHref}
              onClick={onClose}
              className="text-primary hover:text-primary-fixed font-medium underline underline-offset-4"
            >
              {copy.policyLabel}
            </Link>
            .
          </p>

          <div className="rounded-xl bg-surface-container border border-outline-variant/35 overflow-hidden">
            <div className="flex items-center justify-between gap-4 p-4">
              <button
                type="button"
                aria-expanded={openRequired}
                onClick={() => setOpenRequired((prev) => !prev)}
                className="flex items-center gap-3 text-left flex-1 cursor-pointer group"
              >
                <ChevronDown
                  className={`w-4 h-4 text-primary shrink-0 transition-transform duration-200 ${
                    openRequired ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
                <span className="font-sans text-sm sm:text-base font-medium text-on-surface group-hover:text-primary transition-colors">
                  {copy.requiredTitle}
                </span>
              </button>
              <span className="font-mono text-xs text-secondary px-2.5 py-1 rounded-full bg-secondary-container/40 border border-secondary/30 shrink-0">
                {copy.requiredBadge}
              </span>
            </div>
            {openRequired ? (
              <div className="px-4 pb-4 pt-1 border-t border-outline-variant/20 space-y-3">
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                  {copy.requiredBody}
                </p>
                <CookiesTable cookieType="Functional" />
              </div>
            ) : null}
          </div>

          <div className="rounded-xl bg-surface-container border border-outline-variant/35 overflow-hidden">
            <div className="flex items-center justify-between gap-4 p-4">
              <button
                type="button"
                aria-expanded={openComments}
                onClick={() => setOpenComments((prev) => !prev)}
                className="flex items-center gap-3 text-left flex-1 cursor-pointer group"
              >
                <ChevronDown
                  className={`w-4 h-4 text-primary shrink-0 transition-transform duration-200 ${
                    openComments ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
                <span className="font-sans text-sm sm:text-base font-medium text-on-surface group-hover:text-primary transition-colors">
                  {copy.commentsTitle}
                </span>
              </button>

              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  id="comments-cookies-check"
                  name="comments-cookies-check"
                  aria-label={copy.commentsToggleAria}
                  onChange={onCommentsChange}
                  checked={allowComments}
                  className="sr-only peer"
                />
                <span className="w-11 h-6 rounded-full bg-surface-container-highest border border-outline-variant/50 peer-checked:bg-primary-container peer-checked:border-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:rounded-full after:bg-on-surface peer-checked:after:bg-on-primary-container peer-checked:after:translate-x-5 after:transition-transform" />
              </label>
            </div>
            {openComments ? (
              <div className="px-4 pb-4 pt-1 border-t border-outline-variant/20 space-y-3">
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                  {copy.commentsBody}
                </p>
                <CookiesTable cookieType="Comments" />
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 px-6 py-4 border-t border-outline-variant/30 bg-surface-container-lowest/70">
          <button type="button" className={BTN_PRIMARY} onClick={onAcceptAll}>
            {copy.acceptAll}
          </button>
          <button type="button" className={BTN_SECONDARY} onClick={onAcceptRequired}>
            {copy.acceptRequired}
          </button>
          <button
            type="button"
            className={`${BTN_SECONDARY} sm:ml-auto text-primary`}
            onClick={onSavePreferences}
          >
            {copy.savePrefs}
          </button>
        </div>
      </div>
    </div>
  );
}
