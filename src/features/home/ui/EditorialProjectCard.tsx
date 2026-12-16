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

interface EditorialProjectCardProps {
  article: EditorialArticle;
  section: EditorialSectionConfig;
}

export default function EditorialProjectCard({
  article,
  section,
}: EditorialProjectCardProps): JSX.Element {
  const { pathFor } = useI18n();
  const statusLabel = article.status ?? article.formattedDate;
  const isProduction = statusLabel.toLowerCase().includes('producción');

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
                <div className="relative h-48 bg-surface-container-high overflow-hidden border-b border-outline-variant/20 shrink-0">
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    placeholder={article.imageBlurUrl ? 'blur' : 'empty'}
                    blurDataURL={article.imageBlurUrl}
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-surface-container-lowest/85 backdrop-blur-sm text-primary font-mono text-xs border border-outline-variant/40">
                    {`${section.badgeLabel} · ${article.readTime} min`}
                  </div>
                </div>
              ) : null}

              <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-3">
                  {!article.imageUrl ? (
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded bg-surface-container-high font-mono text-xs border border-outline-variant/40 text-primary">
                        {`${section.badgeLabel} · ${article.readTime} min`}
                      </span>
                      <span className="font-mono text-xs text-outline">
                        {article.formattedDate}
                      </span>
                    </div>
                  ) : null}
                  <h3 className="font-sans text-xl font-semibold leading-snug text-on-surface group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                    {article.excerpt}
                  </p>
                  {article.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs text-outline">
                      {article.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded bg-surface-container">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-2 border-t border-outline-variant/20 flex items-center justify-between text-primary font-mono text-xs">
                  <span className="group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1.5">
                    {section.ctaLabel} <span aria-hidden="true">→</span>
                  </span>
                  <span
                    className={
                      isProduction
                        ? 'text-secondary font-mono text-xs'
                        : 'text-outline font-mono text-xs'
                    }
                  >
                    {statusLabel}
                  </span>
                </div>
              </div>
            </Link>
          </article>
        </BorderGlowWrapper>
      </div>
    </div>
  );
}
