import Link from 'next/link';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import type { JSX } from 'react';
import { getLocalizedPath } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import type { EditorialPostDetail } from '../domain/postDetailTypes';
import AuthorAvatar from './AuthorAvatar';
import ShareArticleButton from './ShareArticleButton';

interface PostHeaderProps {
  detail: EditorialPostDetail;
  locale?: Locale;
}

function renderHeadline(title: string, emphasis?: string): JSX.Element {
  if (!emphasis || !title.includes(emphasis)) {
    return <>{title}</>;
  }
  const index = title.indexOf(emphasis);
  const before = title.slice(0, index);
  const after = title.slice(index + emphasis.length);
  return (
    <>
      {before}
      <em className="italic text-primary font-normal">{emphasis}</em>
      {after}
    </>
  );
}

export default function PostHeader({
  detail,
  locale = DEFAULT_LOCALE,
}: PostHeaderProps): JSX.Element {
  const isEn = locale === 'en';
  const badgeTone =
    detail.category === 'opinion'
      ? 'bg-secondary-container/40 text-secondary border-secondary/30'
      : 'bg-surface-container-high text-primary border-primary-container/35';

  return (
    <header className="pt-8 pb-10 md:pt-12 md:pb-12">
      <div className="mb-8">
        <Link
          href={getLocalizedPath('home', locale)}
          className="inline-flex items-center gap-2 font-mono text-xs tracking-wide text-on-surface-variant hover:text-primary transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isEn ? 'Back to all articles' : 'Volver a todos los artículos'}</span>
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full border font-mono text-xs uppercase tracking-widest ${badgeTone}`}
        >
          {detail.categoryLabel}
        </span>
        {detail.notebookNumber ? (
          <span className="font-mono text-xs tracking-widest uppercase text-outline">
            {detail.notebookNumber}
          </span>
        ) : null}
      </div>

      <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-tight tracking-tight text-on-surface mb-6 max-w-4xl">
        {renderHeadline(detail.title, detail.titleEmphasis)}
      </h1>

      {detail.excerpt ? (
        <p className="font-sans text-lg md:text-xl leading-relaxed text-on-surface-variant max-w-3xl mb-10">
          {detail.excerpt}
        </p>
      ) : null}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-6 border-t border-outline-variant/25">
        <div className="flex items-center gap-3.5">
          <AuthorAvatar author={detail.author} />
          <div className="min-w-0">
            <p className="font-sans text-sm font-medium text-on-surface">{detail.author.name}</p>
            <p className="font-sans text-xs text-on-surface-variant">{detail.author.role}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          <div className="flex items-center gap-4 font-mono text-xs text-on-surface-variant">
            {detail.formattedDate ? (
              <time dateTime={detail.isoDate} className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-outline" aria-hidden="true" />
                <span>{detail.formattedDate}</span>
              </time>
            ) : null}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-outline" aria-hidden="true" />
              <span>
                {detail.readTime} {isEn ? 'min read' : 'min de lectura'}
              </span>
            </span>
          </div>
          <ShareArticleButton
            canonicalUrl={detail.canonicalUrl}
            title={detail.title}
            text={detail.excerpt}
            locale={locale}
          />
        </div>
      </div>
    </header>
  );
}
