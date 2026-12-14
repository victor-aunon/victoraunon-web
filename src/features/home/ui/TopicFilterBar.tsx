'use client';

import type { JSX } from 'react';
import {
  EDITORIAL_FILTERS,
  type EditorialFilter,
} from 'src/features/home/domain/editorialCategory';

interface TopicFilterBarProps {
  activeFilter: EditorialFilter;
  onSelectFilter: (filter: EditorialFilter) => void;
}

export default function TopicFilterBar({
  activeFilter,
  onSelectFilter,
}: TopicFilterBarProps): JSX.Element {
  return (
    <div
      role="group"
      aria-label="Filtrar artículos por categoría"
      className="flex flex-wrap items-center gap-2 pt-2 pb-4"
    >
      {EDITORIAL_FILTERS.map((filter) => {
        const isActive = activeFilter === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectFilter(filter.id)}
            className={
              isActive
                ? 'px-3.5 py-1.5 rounded-lg bg-primary-container text-on-primary-container font-mono text-xs font-medium tracking-wide transition-colors cursor-pointer'
                : 'px-3.5 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface font-mono text-xs tracking-wide border border-outline-variant/40 transition-colors cursor-pointer'
            }
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
