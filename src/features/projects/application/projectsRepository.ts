import type { ProjectsCatalogInput, ProjectsViewModel } from '../domain/projectsTypes';

export interface ProjectsRepository {
  loadCatalog(): Promise<ProjectsCatalogInput>;
}

export type GetProjectsViewResult =
  | {
      readonly status: 'ok';
      readonly data: ProjectsViewModel;
    }
  | {
      readonly status: 'error';
      readonly code: 'VALIDATION_ERROR' | 'STORAGE_ERROR';
      readonly message: string;
    };
