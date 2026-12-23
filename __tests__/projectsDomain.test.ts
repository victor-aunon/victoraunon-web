import { describe, expect, it } from 'vite-plus/test';
import {
  computeTotalArtifactsCount,
  filterFeaturedProjects,
} from 'src/features/projects/domain/projectsFilter';
import { ProjectsValidationError } from 'src/features/projects/domain/projectsTypes';
import {
  isSafeProjectHref,
  resolveBookingHref,
  validateProjectsCatalog,
} from 'src/features/projects/domain/projectsValidation';
import { PROJECTS_CATALOG_DATA } from 'src/features/projects/infrastructure/projectsCatalogData';

describe('projectsValidation & projectsFilter', () => {
  it('validates the static Atelier Digital projects catalog and computes total count (7)', () => {
    const viewModel = validateProjectsCatalog(PROJECTS_CATALOG_DATA);

    expect(viewModel.featuredProjects).toHaveLength(3);
    expect(viewModel.workshopTools).toHaveLength(4);
    expect(viewModel.totalArtifactsCount).toBe(7);
    expect(computeTotalArtifactsCount(3, 4)).toBe(7);
  });

  it('accepts safe internal paths and https URLs, rejecting unsafe schemes and #', () => {
    expect(isSafeProjectHref('/services')).toBe(true);
    expect(isSafeProjectHref('/posts/seed-pipeline-render-canvas')).toBe(true);
    expect(isSafeProjectHref('https://github.com/victoraunon')).toBe(true);

    expect(isSafeProjectHref('#')).toBe(false);
    expect(isSafeProjectHref('')).toBe(false);
    expect(isSafeProjectHref('//evil.example/path')).toBe(false);
    expect(isSafeProjectHref('javascript:alert(1)')).toBe(false);
    expect(isSafeProjectHref('data:text/html,boom')).toBe(false);
    expect(isSafeProjectHref('http://insecure.example')).toBe(false);
  });

  it('resolves booking URL safely and falls back to /contacto on invalid values', () => {
    expect(resolveBookingHref('https://cal.com/victoraunon/20min')).toBe(
      'https://cal.com/victoraunon/20min',
    );
    expect(resolveBookingHref('/contacto')).toBe('/contacto');
    expect(resolveBookingHref('')).toBe('/contacto');
    expect(resolveBookingHref('javascript:void(0)')).toBe('/contacto');
  });

  it('rejects catalog with unsafe action link URL', () => {
    const broken = {
      ...PROJECTS_CATALOG_DATA,
      featuredProjects: PROJECTS_CATALOG_DATA.featuredProjects.map((project, index) =>
        index === 0
          ? {
              ...project,
              actions: [
                {
                  label: 'Bad',
                  href: 'javascript:alert(1)',
                  variant: 'primary' as const,
                  external: true,
                },
              ],
            }
          : project,
      ),
    };

    expect(() => validateProjectsCatalog(broken)).toThrow(ProjectsValidationError);
  });

  it('rejects workshop tool with negative star count', () => {
    const broken = {
      ...PROJECTS_CATALOG_DATA,
      workshopTools: PROJECTS_CATALOG_DATA.workshopTools.map((tool, index) =>
        index === 0 ? { ...tool, stars: -5 } : tool,
      ),
    };

    expect(() => validateProjectsCatalog(broken)).toThrow(ProjectsValidationError);
  });

  it('filters featured projects purely by category', () => {
    const viewModel = validateProjectsCatalog(PROJECTS_CATALOG_DATA);

    expect(filterFeaturedProjects(viewModel.featuredProjects, 'all')).toHaveLength(3);
    expect(filterFeaturedProjects(viewModel.featuredProjects, 'graphics')).toHaveLength(2);
    expect(filterFeaturedProjects(viewModel.featuredProjects, 'local-first')).toHaveLength(1);
    expect(filterFeaturedProjects(viewModel.featuredProjects, 'consulting')).toHaveLength(0);
  });
});
