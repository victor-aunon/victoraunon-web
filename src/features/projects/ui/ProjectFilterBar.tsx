'use client';

import type { JSX } from 'react';
import type { ProjectFilterId, ProjectFilterTab } from '../domain/projectsTypes';

interface ProjectFilterBarProps {
  readonly tabs: readonly ProjectFilterTab[];
  readonly activeFilter: ProjectFilterId;
  readonly totalArtifactsCount: number;
  readonly onSelectFilter: (filter: ProjectFilterId) => void;
}

export default function ProjectFilterBar({
  tabs,
  activeFilter,
  totalArtifactsCount,
  onSelectFilter,
}: ProjectFilterBarProps): JSX.Element {
  return (
    <div
      role="group"
      aria-label="Filtrar proyectos por categoría"
      className="flex flex-wrap items-center gap-2.5"
    >
      {tabs.map((tab) => {
        const isActive = activeFilter === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectFilter(tab.id)}
            className={
              isActive
                ? 'atelier-pressable inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-high text-primary font-sans text-sm font-medium border border-primary/30 shadow-sm transition-all duration-200 cursor-pointer'
                : 'atelier-pressable inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-sans text-sm font-medium border border-transparent transition-all duration-200 cursor-pointer'
            }
          >
            <span>{tab.label}</span>
            {tab.showTotalCount ? (
              <span className="font-mono text-xs bg-primary-container/20 text-primary px-1.5 py-0.5 rounded">
                {totalArtifactsCount}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
