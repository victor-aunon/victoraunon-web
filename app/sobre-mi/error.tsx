'use client';

import type { JSX } from 'react';
import AboutErrorState from 'src/features/about/ui/AboutErrorState';

interface SobreMiErrorProps {
  readonly reset: () => void;
}

export default function SobreMiError({ reset }: SobreMiErrorProps): JSX.Element {
  return <AboutErrorState onRetry={reset} />;
}
