'use client';

import type { JSX } from 'react';
import ProjectsErrorState from 'src/features/projects/ui/ProjectsErrorState';

interface ProyectosErrorProps {
  readonly reset: () => void;
}

export default function ProyectosError({ reset }: ProyectosErrorProps): JSX.Element {
  return <ProjectsErrorState onRetry={reset} />;
}
