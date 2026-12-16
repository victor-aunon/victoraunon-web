import { getProjectsView } from 'src/features/projects/application/getProjectsView';
import type { GetProjectsViewResult } from 'src/features/projects/application/projectsRepository';
import {
  createStaticProjectsRepository,
  staticProjectsRepository,
} from 'src/features/projects/infrastructure/staticProjectsRepository';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';

const enProjectsRepository = createStaticProjectsRepository('en');

export async function loadProjectsView(
  locale: Locale = DEFAULT_LOCALE,
): Promise<GetProjectsViewResult> {
  const repository = locale === 'en' ? enProjectsRepository : staticProjectsRepository;
  return getProjectsView(repository);
}
