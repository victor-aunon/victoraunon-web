'use client';

import type { JSX } from 'react';
import ContactErrorState from 'src/features/contact/ui/ContactErrorState';

interface ContactErrorBoundaryProps {
  readonly reset: () => void;
}

export default function ContactError({ reset }: ContactErrorBoundaryProps): JSX.Element {
  return <ContactErrorState onRetry={reset} />;
}
