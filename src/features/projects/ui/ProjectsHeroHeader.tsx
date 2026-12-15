import type { JSX } from 'react';
import type { ProjectFilterId, ProjectsViewModel } from '../domain/projectsTypes';
import ProjectFilterBar from './ProjectFilterBar';

interface ProjectsHeroHeaderProps {
  readonly data: ProjectsViewModel;
  readonly activeFilter: ProjectFilterId;
  readonly onSelectFilter: (filter: ProjectFilterId) => void;
}

export default function ProjectsHeroHeader({
  data,
  activeFilter,
  onSelectFilter,
}: ProjectsHeroHeaderProps): JSX.Element {
  return (
    <header className="flex flex-col gap-8 pb-12 border-b border-outline-variant/30">
      <div className="relative flex flex-wrap items-center justify-between gap-3 pb-4 font-mono text-xs text-on-surface-variant">
        <span className="inline-flex items-center gap-2 uppercase tracking-widest text-primary">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-container" aria-hidden="true" />
          <span>{data.contextLabel}</span>
        </span>
        <span className="uppercase tracking-widest text-outline">{data.atelierLabel}</span>
        <span
          aria-hidden="true"
          className="atelier-rule-draw absolute inset-x-0 bottom-0 h-px bg-outline-variant/40"
        />
      </div>

      <div className="flex flex-col max-w-4xl gap-6">
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-on-surface leading-tight font-normal tracking-tight">
          {data.headlinePrefix}
          <em className="atelier-editorial-focus italic text-primary font-normal">
            {data.headlineEmphasis}
          </em>
          {data.headlineSuffix}
        </h1>

        <p className="font-sans text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-2xl">
          {data.leadCopy}
        </p>

        <div className="pt-2">
          <ProjectFilterBar
            tabs={data.filterTabs}
            activeFilter={activeFilter}
            totalArtifactsCount={data.totalArtifactsCount}
            onSelectFilter={onSelectFilter}
          />
        </div>
      </div>
    </header>
  );
}
