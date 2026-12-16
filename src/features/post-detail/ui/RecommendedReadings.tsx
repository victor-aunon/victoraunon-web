import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import type { JSX } from 'react';
import { getLocalizedPath } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import type { RecommendedArticle } from '../domain/postDetailTypes';

interface RecommendedReadingsProps {
  articles: readonly RecommendedArticle[];
  locale?: Locale;
}

export default function RecommendedReadings({
  articles,
  locale = DEFAULT_LOCALE,
}: RecommendedReadingsProps): JSX.Element | null {
  if (articles.length === 0) {
    return null;
  }
  const isEn = locale === 'en';

  return (
    <section
      aria-labelledby="recommended-readings-heading"
      className="mt-20 pt-14 border-t border-outline-variant/35"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
            {isEn ? 'Workshop Notebook' : 'Cuaderno de Taller'}
          </p>
          <h2
            id="recommended-readings-heading"
            className="font-serif text-3xl md:text-4xl text-on-surface"
          >
            {isEn ? 'Recommended readings to continue' : 'Lecturas recomendadas para continuar'}
          </h2>
        </div>

        <Link
          href={getLocalizedPath('home', locale)}
          className="inline-flex items-center gap-2 font-mono text-xs tracking-wide text-on-surface-variant hover:text-primary transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
        >
          <span>{isEn ? 'Explore all essays' : 'Explorar todos los ensayos'}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((article) => (
          <article
            key={article.slug}
            className="group flex flex-col justify-between rounded-2xl bg-surface-container-low border border-outline-variant/35 hover:border-primary/40 p-6 md:p-7 transition-colors duration-200"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4 font-mono text-xs">
                <span className="text-primary uppercase tracking-widest">
                  {article.categoryLabel}
                </span>
                <span className="text-outline">{article.formattedDate}</span>
              </div>

              <h3 className="font-serif text-2xl text-on-surface group-hover:text-primary transition-colors duration-200 mb-3">
                <Link
                  href={getLocalizedPath('posts', locale, article.slug)}
                  className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
                >
                  {article.title}
                </Link>
              </h3>

              {article.excerpt ? (
                <p className="font-sans text-sm leading-relaxed text-on-surface-variant line-clamp-3 mb-6">
                  {article.excerpt}
                </p>
              ) : null}
            </div>

            <div className="flex items-center justify-between gap-4 pt-4 border-t border-outline-variant/25 font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 text-outline">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{article.readTime} min</span>
              </span>
              <Link
                href={getLocalizedPath('posts', locale, article.slug)}
                className="inline-flex items-center gap-1.5 text-primary hover:text-primary-fixed transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
              >
                <span>{isEn ? 'Read essay →' : 'Leer ensayo →'}</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
