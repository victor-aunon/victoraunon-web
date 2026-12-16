'use client';

import Image from 'next/image';
import Link from 'next/link';
import BorderGlowWrapper from 'components/ui/BorderGlow';
import type { JSX } from 'react';
import type {
  EditorialArticle,
  EditorialSectionConfig,
} from 'src/features/home/domain/editorialCategory';
import { useI18n } from 'src/i18n/I18nProvider';

interface EditorialArticleCardProps {
  article: EditorialArticle;
  section: EditorialSectionConfig;
}

export default function EditorialArticleCard({
  article,
  section,
}: EditorialArticleCardProps): JSX.Element {
  const { pathFor } = useI18n();
  const isOpinion = section.id === 'opinion';
  const accentTextClass = section.accentTone === 'secondary' ? 'text-secondary' : 'text-primary';
  const titleClass = isOpinion
    ? 'font-serif text-2xl leading-snug text-on-surface group-hover:text-primary transition-colors'
    : 'font-sans text-xl font-semibold leading-snug text-on-surface group-hover:text-primary transition-colors';

  return (
    <div className="atelier-hover-shell group h-full">
      <div className="atelier-hover-surface h-full rounded-xl">
        <BorderGlowWrapper>
          <article className="h-full flex-1 rounded-xl bg-surface-container-low border border-outline-variant/30 group-hover:border-outline/50 group-hover:bg-surface-container overflow-hidden transition-colors duration-200">
            <Link
              href={pathFor('posts', article.slug)}
              className="h-full flex flex-col justify-between"
            >
              {article.imageUrl ? (
                <div className="relative h-44 bg-surface-container-high overflow-hidden border-b border-outline-variant/20 shrink-0">
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    placeholder={article.imageBlurUrl ? 'blur' : 'empty'}
                    blurDataURL={article.imageBlurUrl}
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                </div>
              ) : null}

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded bg-surface-container-high font-mono text-xs border border-outline-variant/40 ${accentTextClass}`}
                    >
                      {`${section.badgeLabel} · ${article.readTime} min`}
                    </span>
                    <span className="font-mono text-xs text-outline">{article.formattedDate}</span>
                  </div>

                  <h3 className={titleClass}>{article.title}</h3>

                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div
                  className={`pt-5 mt-4 border-t border-outline-variant/20 flex items-center justify-between font-mono text-xs ${accentTextClass}`}
                >
                  <span className="group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1.5">
                    {section.ctaLabel} <span aria-hidden="true">→</span>
                  </span>
                  <span className="text-outline font-mono text-xs">{article.topicLabel}</span>
                </div>
              </div>
            </Link>
          </article>
        </BorderGlowWrapper>
      </div>
    </div>
  );
}
