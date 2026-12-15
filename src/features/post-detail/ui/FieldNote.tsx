import { Compass } from 'lucide-react';
import type { JSX, ReactNode } from 'react';

interface FieldNoteProps {
  title?: string;
  children?: ReactNode;
}

export default function FieldNote({
  title = 'Nota de campo',
  children,
}: FieldNoteProps): JSX.Element {
  return (
    <aside
      aria-label={title}
      className="not-prose my-8 rounded-xl bg-surface-container-low border border-primary-container/35 border-l-4 border-l-primary p-5 md:p-6"
    >
      <div className="flex items-center gap-2.5 mb-3">
        <Compass className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
        <p className="font-mono text-xs uppercase tracking-widest text-primary">{title}</p>
      </div>
      <div className="font-sans text-sm md:text-base leading-relaxed text-on-surface-variant space-y-2">
        {children}
      </div>
    </aside>
  );
}
