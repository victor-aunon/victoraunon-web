import { getProjectsView } from 'src/features/projects/application/getProjectsView';
import type { GetProjectsViewResult } from 'src/features/projects/application/projectsRepository';
import { staticProjectsRepository } from 'src/features/projects/infrastructure/staticProjectsRepository';

export async function loadProjectsView(): Promise<GetProjectsViewResult> {
  return getProjectsView(staticProjectsRepository);
}
