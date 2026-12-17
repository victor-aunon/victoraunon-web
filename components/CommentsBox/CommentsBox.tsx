'use client';

import { DiscussionEmbed } from 'disqus-react';
import { MessageSquare } from 'lucide-react';
import Link from 'next/link';
import type { JSX } from 'react';
import { siteConfig } from 'app/commonMetadata';
import useCookieConsent from 'hooks/useCookieConsent';
import { useI18n } from 'src/i18n/I18nProvider';

interface CommentsBoxProps {
  readonly slug: string;
  readonly title: string;
  readonly shortname: string;
}

const COMMENTS_COPY = {
  es: {
    eyebrow: 'Conversación · Disqus',
    heading: 'Comentarios',
    subtitle: '¿Tienes dudas, matices o experiencia propia con este enfoque? Déjalo por aquí.',
    consentTitle: 'Los comentarios utilizan cookies de terceros (Disqus)',
    consentBody:
      'Para proteger tu privacidad, no cargamos Disqus hasta que aceptes las cookies de comentarios. Puedes revisar los detalles en la',
    policyLabel: 'Política de Cookies',
    loadButton: 'Cargar comentarios de Disqus',
    disqusLanguage: 'es_ES',
  },
  en: {
    eyebrow: 'Discussion · Disqus',
    heading: 'Comments',
    subtitle: 'Have questions, edge cases, or thoughts on this approach? Join the conversation.',
    consentTitle: 'Comments use third-party cookies (Disqus)',
    consentBody:
      'To protect your privacy, Disqus is only loaded after you accept comment cookies. You can review the details in our',
    policyLabel: 'Cookies Policy',
    loadButton: 'Load Disqus comments',
    disqusLanguage: 'en',
  },
} as const;

export default function CommentsBox({
  slug,
  title,
  shortname,
}: CommentsBoxProps): JSX.Element | null {
  const { locale, pathFor } = useI18n();
  const { allowComments, acceptConsentAll } = useCookieConsent();
  const trimmedShortname = shortname.trim();

  if (!trimmedShortname) {
    return null;
  }

  const copy = COMMENTS_COPY[locale];

  return (
    <section
      aria-labelledby="post-comments-heading"
      className="mt-14 pt-10 border-t border-outline-variant/35"
    >
      <div className="flex flex-col gap-2 mb-6">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
          <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{copy.eyebrow}</span>
        </span>
        <h2
          id="post-comments-heading"
          className="font-serif text-2xl sm:text-3xl text-on-surface font-normal"
        >
          {copy.heading}
        </h2>
        <p className="font-sans text-sm text-on-surface-variant">{copy.subtitle}</p>
      </div>

      <div className="rounded-2xl bg-surface-container-low border border-outline-variant/35 p-5 sm:p-8">
        {allowComments ? (
          <DiscussionEmbed
            shortname={trimmedShortname}
            config={{
              url: `https://${siteConfig.website}/posts/${slug}`,
              identifier: slug.replaceAll('-', '_'),
              title,
              language: copy.disqusLanguage,
            }}
          />
        ) : (
          <div className="flex flex-col items-start gap-4">
            <p className="font-sans text-base font-medium text-on-surface">{copy.consentTitle}</p>
            <p className="font-sans text-sm text-on-surface-variant leading-relaxed max-w-2xl">
              {copy.consentBody}{' '}
              <Link
                href={pathFor('cookies')}
                className="text-primary hover:text-primary-fixed font-medium underline underline-offset-4"
              >
                {copy.policyLabel}
              </Link>
              .
            </p>
            <button
              type="button"
              onClick={acceptConsentAll}
              className="atelier-pressable inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-mono text-xs font-medium tracking-wide transition-colors cursor-pointer"
            >
              {copy.loadButton}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
