'use client';

import ReadingHorizon from 'components/ui/ReadingHorizon';
import ScrollReveal from 'components/ui/ScrollReveal';
import { useCallback, useState, type JSX } from 'react';
import { flushSync } from 'react-dom';
import { filterFeaturedProjects } from '../domain/projectsFilter';
import type { ProjectFilterId, ProjectsViewModel } from '../domain/projectsTypes';
import CollaborationBridgeSection from './CollaborationBridgeSection';
import FeaturedProjectsSection from './FeaturedProjectsSection';
import ProjectsHeroHeader from './ProjectsHeroHeader';
import WorkshopToolsSection from './WorkshopToolsSection';

interface EditorialProjectsViewProps {
  readonly data: ProjectsViewModel;
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void) => unknown;
};

export default function EditorialProjectsView({ data }: EditorialProjectsViewProps): JSX.Element {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>('all');

  const handleSelectFilter = useCallback((nextFilter: ProjectFilterId): void => {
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

  const visibleProjects = filterFeaturedProjects(data.featuredProjects, activeFilter);

  return (
    <div className="flex flex-col">
      <ReadingHorizon />

      <ProjectsHeroHeader
        data={data}
        activeFilter={activeFilter}
        onSelectFilter={handleSelectFilter}
      />

      <ScrollReveal>
        <FeaturedProjectsSection
          projects={visibleProjects}
          activeFilter={activeFilter}
          onResetFilter={() => handleSelectFilter('all')}
        />
      </ScrollReveal>

      <ScrollReveal>
        <WorkshopToolsSection header={data.workshopHeader} tools={data.workshopTools} />
      </ScrollReveal>

      <ScrollReveal>
        <CollaborationBridgeSection bridge={data.collaborationBridge} />
      </ScrollReveal>
    </div>
  );
}
