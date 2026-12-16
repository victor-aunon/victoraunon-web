import type { JSX } from 'react';
import { loadProjectsView } from 'lib/projectsView';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import EditorialProjectsView from 'src/features/projects/ui/EditorialProjectsView';
import ProjectsErrorState from 'src/features/projects/ui/ProjectsErrorState';

interface ProyectosPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export default async function ProyectosPage({ params }: ProyectosPageProps): Promise<JSX.Element> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const result = await loadProjectsView(resolvedLocale);

  if (result.status !== 'ok') {
    return <ProjectsErrorState />;
  }

  return <EditorialProjectsView data={result.data} />;
}
