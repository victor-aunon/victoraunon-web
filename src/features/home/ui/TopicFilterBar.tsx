'use client';

import { motion, MotionConfig } from 'framer-motion';
import type { JSX } from 'react';
import {
  getEditorialFilters,
  type EditorialFilter,
} from 'src/features/home/domain/editorialCategory';
import { useI18n } from 'src/i18n/I18nProvider';

interface TopicFilterBarProps {
  activeFilter: EditorialFilter;
  onSelectFilter: (filter: EditorialFilter) => void;
}

const PILL_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 0.7,
};

export default function TopicFilterBar({
  activeFilter,
  onSelectFilter,
}: TopicFilterBarProps): JSX.Element {
  const { locale, t } = useI18n();
  const filters = getEditorialFilters(locale);

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="group"
        aria-label={t.home.filterAriaLabel}
        className="flex flex-wrap items-center gap-2 pt-2 pb-4"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectFilter(filter.id)}
              className={`atelier-pressable relative px-3.5 py-1.5 rounded-lg font-mono text-xs tracking-wide cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                isActive
                  ? 'text-on-primary-container font-medium'
                  : 'bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border border-outline-variant/40'
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="atelier-topic-pill"
                  transition={PILL_SPRING}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-lg bg-primary-container shadow-sm"
                />
              ) : null}
              <span className="relative z-10">{filter.label}</span>
            </button>
          );
        })}
      </div>
    </MotionConfig>
  );
}
