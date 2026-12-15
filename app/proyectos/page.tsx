import type { JSX } from 'react';
import { loadProjectsView } from 'lib/projectsView';
import EditorialProjectsView from 'src/features/projects/ui/EditorialProjectsView';
import ProjectsErrorState from 'src/features/projects/ui/ProjectsErrorState';

export default async function ProyectosPage(): Promise<JSX.Element> {
  const result = await loadProjectsView();

  if (result.status !== 'ok') {
    return <ProjectsErrorState />;
  }

  return <EditorialProjectsView data={result.data} />;
}
