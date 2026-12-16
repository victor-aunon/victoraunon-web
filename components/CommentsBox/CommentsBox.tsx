'use client';

import { DiscussionEmbed } from 'disqus-react';
import { MessageSquare } from 'lucide-react';
import type { JSX } from 'react';
import { siteConfig } from 'app/commonMetadata';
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
    disqusLanguage: 'es_ES',
  },
  en: {
    eyebrow: 'Discussion · Disqus',
    heading: 'Comments',
    subtitle: 'Have questions, edge cases, or thoughts on this approach? Join the conversation.',
    disqusLanguage: 'en',
  },
} as const;

export default function CommentsBox({
  slug,
  title,
  shortname,
}: CommentsBoxProps): JSX.Element | null {
  const { locale } = useI18n();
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
        <DiscussionEmbed
          shortname={trimmedShortname}
          config={{
            url: `https://${siteConfig.website}/posts/${slug}`,
            identifier: slug.replaceAll('-', '_'),
            title,
            language: copy.disqusLanguage,
          }}
        />
      </div>
    </section>
  );
}
