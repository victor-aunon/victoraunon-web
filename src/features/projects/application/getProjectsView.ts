import { ProjectsValidationError } from '../domain/projectsTypes';
import { validateProjectsCatalog } from '../domain/projectsValidation';
import type { GetProjectsViewResult, ProjectsRepository } from './projectsRepository';

export async function getProjectsView(
  repository: ProjectsRepository,
): Promise<GetProjectsViewResult> {
  try {
    const rawCatalog = await repository.loadCatalog();
    const validated = validateProjectsCatalog(rawCatalog);
    return { status: 'ok', data: validated };
  } catch (error) {
    if (error instanceof ProjectsValidationError) {
      return {
        status: 'error',
        code: 'VALIDATION_ERROR',
        message: 'El catálogo de proyectos no superó la validación de integridad.',
      };
    }
    return {
      status: 'error',
      code: 'STORAGE_ERROR',
      message: 'No se pudo cargar el catálogo de proyectos en este momento.',
    };
  }
}
