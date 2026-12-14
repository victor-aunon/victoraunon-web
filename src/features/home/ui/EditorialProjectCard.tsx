import Image from 'next/image';
import Link from 'next/link';
import BorderGlow from 'components/ui/BorderGlow';
import type { JSX } from 'react';
import type {
  EditorialArticle,
  EditorialSectionConfig,
} from 'src/features/home/domain/editorialCategory';

interface EditorialProjectCardProps {
  article: EditorialArticle;
  section: EditorialSectionConfig;
}

export default function EditorialProjectCard({
  article,
  section,
}: EditorialProjectCardProps): JSX.Element {
  const statusLabel = article.status ?? article.formattedDate;
  const isProduction = statusLabel.toLowerCase().includes('producción');

  return (
    <BorderGlow
      className="h-full"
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
      <article className="h-full flex-1 rounded-xl bg-surface-container-low border border-outline-variant/30 hover:border-outline/50 hover:bg-surface-container overflow-hidden group transition-all duration-200">
        <Link href={`/posts/${article.slug}`} className="h-full flex flex-col justify-between">
          <div className="relative h-48 bg-surface-container-high overflow-hidden border-b border-outline-variant/20">
            {article.imageUrl ? (
              <Image
                src={article.imageUrl}
                alt={article.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
              />
            ) : (
              <div className="atelier-card-fallback w-full h-full flex flex-col justify-end p-5">
                <span className="font-mono text-xs uppercase tracking-widest text-outline">
                  {article.topicLabel}
                </span>
                <span className="font-serif text-xl text-on-surface/80 italic line-clamp-1 mt-1">
                  {article.title}
                </span>
              </div>
            )}
            <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-surface-container-lowest/85 backdrop-blur-sm text-primary font-mono text-xs border border-outline-variant/40">
              {`${section.badgeLabel} · ${article.readTime} min`}
            </div>
          </div>

          <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
            <div className="flex flex-col gap-2">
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
    </BorderGlow>
  );
}
