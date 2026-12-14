'use client';

import { useMemo, useState, type JSX } from 'react';
import {
  getVisibleSections,
  groupArticlesByCategory,
  type EditorialFilter,
} from 'src/features/home/domain/editorialCategory';
import type { PostMetadata } from 'types/Post';
import EditorialCategorySection from './EditorialCategorySection';
import EditorialHero from './EditorialHero';
import PeriodicDispatch from './PeriodicDispatch';
import ServicesShowcase from './ServicesShowcase';

interface EditorialHomeProps {
  posts: PostMetadata[];
}

export default function EditorialHome({ posts }: EditorialHomeProps): JSX.Element {
  const [activeFilter, setActiveFilter] = useState<EditorialFilter>('all');

  const groupedArticles = useMemo(() => groupArticlesByCategory(posts), [posts]);
  const visibleSections = useMemo(
    () =>
      getVisibleSections(activeFilter).filter((section) => groupedArticles[section.id].length > 0),
    [activeFilter, groupedArticles],
  );

  return (
    <div className="flex flex-col gap-12">
      <EditorialHero activeFilter={activeFilter} onSelectFilter={setActiveFilter} />

      <section aria-label="Artículos categorizados" className="flex flex-col gap-12">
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
                onClick={() => setActiveFilter('all')}
                className="px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-mono text-xs font-medium hover:bg-primary transition-colors cursor-pointer"
              >
                Ver todos los artículos
              </button>
            )}
          </div>
        ) : (
          visibleSections.map((section) => (
            <EditorialCategorySection
              key={section.id}
              section={section}
              articles={groupedArticles[section.id]}
            />
          ))
        )}
      </section>

      <ServicesShowcase />
      <PeriodicDispatch />
    </div>
  );
}
