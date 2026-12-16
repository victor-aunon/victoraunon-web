'use client';

import type { JSX } from 'react';
import AboutErrorState from 'src/features/about/ui/AboutErrorState';

interface AboutErrorProps {
  readonly reset: () => void;
}

export default function AboutError({ reset }: AboutErrorProps): JSX.Element {
  return <AboutErrorState onRetry={reset} />;
}
