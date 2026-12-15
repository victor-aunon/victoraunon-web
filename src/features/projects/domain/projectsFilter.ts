import type { FeaturedProject, ProjectFilterId } from './projectsTypes';

export function filterFeaturedProjects(
  projects: readonly FeaturedProject[],
  activeFilter: ProjectFilterId,
): readonly FeaturedProject[] {
  if (activeFilter === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === activeFilter);
}

export function computeTotalArtifactsCount(
  featuredCount: number,
  workshopToolsCount: number,
): number {
  return featuredCount + workshopToolsCount;
}
