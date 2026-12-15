'use client';

import { useCallback, useMemo, useState, type JSX } from 'react';
import { flushSync } from 'react-dom';
import {
  getVisibleSections,
  groupArticlesByCategory,
  type EditorialFilter,
} from 'src/features/home/domain/editorialCategory';
import type { PostMetadata } from 'types/Post';
import ReadingHorizon from 'components/ui/ReadingHorizon';
import ScrollReveal from 'components/ui/ScrollReveal';
import EditorialCategorySection from './EditorialCategorySection';
import EditorialHero from './EditorialHero';
import PeriodicDispatch from './PeriodicDispatch';
import ServicesShowcase from './ServicesShowcase';

interface EditorialHomeProps {
  posts: PostMetadata[];
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void) => unknown;
};

export default function EditorialHome({ posts }: EditorialHomeProps): JSX.Element {
  const [activeFilter, setActiveFilter] = useState<EditorialFilter>('all');

  const handleSelectFilter = useCallback((nextFilter: EditorialFilter): void => {
    const doc = typeof document !== 'undefined' ? (document as ViewTransitionDocument) : null;
    const prefersReduced =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

    if (doc && typeof doc.startViewTransition === 'function' && !prefersReduced) {
      doc.startViewTransition(() => {
        flushSync(() => {
          setActiveFilter(nextFilter);
        });
      });
      return;
    }

    setActiveFilter(nextFilter);
  }, []);

  const groupedArticles = useMemo(() => groupArticlesByCategory(posts), [posts]);
  const visibleSections = useMemo(
    () =>
      getVisibleSections(activeFilter).filter((section) => groupedArticles[section.id].length > 0),
    [activeFilter, groupedArticles],
  );

  return (
    <div className="flex flex-col gap-12">
      <ReadingHorizon />
      <EditorialHero activeFilter={activeFilter} onSelectFilter={handleSelectFilter} />

      <section
        aria-label="Artículos categorizados"
        className="atelier-catalog-vt flex flex-col gap-12"
      >
        {visibleSections.length === 0 ? (
          <div className="rounded-xl bg-surface-container-low border border-outline-variant/30 p-10 text-center flex flex-col items-center gap-4">
            <p className="font-serif text-2xl text-on-surface">
              Todavía no hay publicaciones en esta sección del taller.
            </p>
            <p className="font-sans text-sm text-on-surface-variant max-w-md">
              Explora todas las categorías o ejecuta el script de artículos semilla en desarrollo
              para poblar la portada editorial.
            </p>
            {activeFilter !== 'all' && (
              <button
                type="button"
                onClick={() => handleSelectFilter('all')}
                className="atelier-pressable px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-mono text-xs font-medium hover:bg-primary cursor-pointer"
              >
                Ver todos los artículos
              </button>
            )}
          </div>
        ) : (
          visibleSections.map((section, idx) => (
            <ScrollReveal key={section.id} delayMs={Math.min(idx * 60, 120)}>
              <EditorialCategorySection section={section} articles={groupedArticles[section.id]} />
            </ScrollReveal>
          ))
        )}
      </section>

      <ScrollReveal>
        <ServicesShowcase />
      </ScrollReveal>

      <ScrollReveal delayMs={60}>
        <PeriodicDispatch />
      </ScrollReveal>
    </div>
  );
}
