import Link from 'next/link';
import BorderGlow from 'components/ui/BorderGlow';
import type { JSX } from 'react';
import type {
  EditorialArticle,
  EditorialSectionConfig,
} from 'src/features/home/domain/editorialCategory';

interface EditorialArticleCardProps {
  article: EditorialArticle;
  section: EditorialSectionConfig;
}

export default function EditorialArticleCard({
  article,
  section,
}: EditorialArticleCardProps): JSX.Element {
  const isOpinion = section.id === 'opinion';
  const accentTextClass = section.accentTone === 'secondary' ? 'text-secondary' : 'text-primary';
  const titleClass = isOpinion
    ? 'font-serif text-2xl leading-snug text-on-surface group-hover:text-primary transition-colors'
    : 'font-sans text-xl font-semibold leading-snug text-on-surface group-hover:text-primary transition-colors';

  return (
    <BorderGlow
      edgeSensitivity={30}
      glowColor="40 80 80"
      backgroundColor="#120F17"
      borderRadius={12}
      glowRadius={40}
      glowIntensity={1}
      coneSpread={25}
      animated={true}
      colors={['#c084fc', '#f472b6', '#38bdf8']}
    >
      <article className="h-full flex-1 rounded-xl bg-surface-container-low border border-outline-variant/30 hover:border-outline/50 hover:bg-surface-container transition-all duration-200 group">
        <Link href={`/posts/${article.slug}`} className="p-6 h-full flex flex-col justify-between">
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
        </Link>
      </article>
    </BorderGlow>
  );
}
