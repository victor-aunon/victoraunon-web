'use client';

import type { JSX } from 'react';
import ServicesErrorState from 'src/features/services/ui/ServicesErrorState';

interface ServicesErrorBoundaryProps {
  readonly reset: () => void;
}

export default function ServicesError({ reset }: ServicesErrorBoundaryProps): JSX.Element {
  return <ServicesErrorState onRetry={reset} />;
}
