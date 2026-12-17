'use client';

import { Cookie } from 'lucide-react';
import Link from 'next/link';
import type { JSX } from 'react';
import useCookieConsent from 'hooks/useCookieConsent';
import { useI18n } from 'src/i18n/I18nProvider';
import CookiePreferencesModal from './CookiePreferencesModal';

const BANNER_COPY = {
  es: {
    eyebrow: 'Privacidad & Cookies',
    bannerTitle: 'Esta página utiliza cookies',
    bannerBody:
      'Utilizamos una cookie técnica esencial para recordar tu elección y, solo si lo aceptas, cookies de terceros de Disqus para cargar los comentarios del blog. Nuestra analítica (Umami autoalojado) no utiliza cookies.',
    policyPrefix: 'Puedes revisar los detalles en nuestra',
    policyLabel: 'Política de Cookies',
    acceptAll: 'Aceptar todas',
    configure: 'Configurar',
  },
  en: {
    eyebrow: 'Privacy & Cookies',
    bannerTitle: 'This website uses cookies',
    bannerBody:
      'We use an essential technical cookie to remember your choice and, only with your consent, third-party Disqus cookies to load blog comments. Our analytics (self-hosted Umami) does not use cookies.',
    policyPrefix: 'You can review all details in our',
    policyLabel: 'Cookies Policy',
    acceptAll: 'Accept all',
    configure: 'Configure',
  },
} as const;

const BTN_PRIMARY =
  'atelier-pressable inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-mono text-xs font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap';
const BTN_SECONDARY =
  'atelier-pressable inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-surface-container-high border border-outline-variant/50 text-on-surface-variant hover:text-primary hover:border-primary/40 font-mono text-xs tracking-wide transition-colors cursor-pointer whitespace-nowrap';

export default function CookieBanner(): JSX.Element {
  const { locale, pathFor } = useI18n();
  const copy = BANNER_COPY[locale];
  const cookiesHref = pathFor('cookies');
  const {
    shouldShowBanner,
    isPreferencesVisible,
    setIsPreferencesVisible,
    acceptConsent,
    acceptConsentAll,
    handleCommentsChange,
    allowComments,
  } = useCookieConsent();

  return (
    <>
      {shouldShowBanner ? (
        <div className="fixed inset-x-4 bottom-4 z-50 flex justify-center pointer-events-none">
          <aside
            aria-label={copy.eyebrow}
            className="pointer-events-auto w-full max-w-5xl rounded-2xl bg-surface-container-low/95 backdrop-blur-md border border-outline-variant/45 shadow-2xl p-5 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5"
          >
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
                <Cookie className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.eyebrow}</span>
              </span>
              <h2 className="font-serif text-xl sm:text-2xl text-on-surface font-normal leading-snug">
                {copy.bannerTitle}
              </h2>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                {copy.bannerBody} {copy.policyPrefix}{' '}
                <Link
                  href={cookiesHref}
                  className="text-primary hover:text-primary-fixed font-medium underline underline-offset-4"
                >
                  {copy.policyLabel}
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full lg:w-auto shrink-0">
              <button
                type="button"
                className={`${BTN_SECONDARY} flex-1 sm:flex-none`}
                onClick={() => setIsPreferencesVisible(true)}
              >
                {copy.configure}
              </button>
              <button
                type="button"
                className={`${BTN_PRIMARY} flex-1 sm:flex-none`}
                onClick={() => acceptConsentAll()}
              >
                {copy.acceptAll}
              </button>
            </div>
          </aside>
        </div>
      ) : null}

      {isPreferencesVisible ? (
        <CookiePreferencesModal
          allowComments={allowComments}
          onCommentsChange={handleCommentsChange}
          onAcceptAll={() => acceptConsentAll()}
          onAcceptRequired={() => acceptConsent(true)}
          onSavePreferences={() => acceptConsent()}
          onClose={() => setIsPreferencesVisible(false)}
        />
      ) : null}
    </>
  );
}
