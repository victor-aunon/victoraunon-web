import { describe, expect, it } from 'vite-plus/test';
import { getProjectsView } from 'src/features/projects/application/getProjectsView';
import type { ProjectsRepository } from 'src/features/projects/application/projectsRepository';
import { PROJECTS_CATALOG_DATA } from 'src/features/projects/infrastructure/projectsCatalogData';

describe('getProjectsView use case', () => {
  it('returns ok with validated ProjectsViewModel when repository succeeds', async () => {
    const repo: ProjectsRepository = {
      async loadCatalog() {
        return PROJECTS_CATALOG_DATA;
      },
    };

    const result = await getProjectsView(repo);

    expect(result.status).toBe('ok');
    if (result.status === 'ok') {
      expect(result.data.totalArtifactsCount).toBe(7);
      expect(result.data.featuredProjects[0].id).toBe('kroma-engine');
    }
  });

  it('returns VALIDATION_ERROR when catalog violates domain invariants', async () => {
    const repo: ProjectsRepository = {
      async loadCatalog() {
        return {
          ...PROJECTS_CATALOG_DATA,
          featuredProjects: [],
        };
      },
    };

    const result = await getProjectsView(repo);

    expect(result.status).toBe('error');
    if (result.status === 'error') {
      expect(result.code).toBe('VALIDATION_ERROR');
    }
  });

  it('returns STORAGE_ERROR without exposing stack traces when repository throws', async () => {
    const repo: ProjectsRepository = {
      async loadCatalog() {
        throw new Error('Disk read failed internally');
      },
    };

    const result = await getProjectsView(repo);

    expect(result.status).toBe('error');
    if (result.status === 'error') {
      expect(result.code).toBe('STORAGE_ERROR');
      expect(result.message).not.toContain('Disk read failed');
    }
  });
});
