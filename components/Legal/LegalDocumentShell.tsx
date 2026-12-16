import type { JSX, ReactNode } from 'react';

interface LegalDocumentShellProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly referenceCode: string;
  readonly children: ReactNode;
}

export default function LegalDocumentShell({
  eyebrow,
  title,
  subtitle,
  referenceCode,
  children,
}: LegalDocumentShellProps): JSX.Element {
  return (
    <article className="max-w-4xl mx-auto py-8 md:py-12 flex flex-col gap-8">
      <header className="flex flex-col gap-4 pb-8 border-b border-outline-variant/35">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-widest">
          <span className="text-primary">{eyebrow}</span>
          <span className="text-outline">{referenceCode}</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl text-on-surface font-normal leading-tight tracking-tight">
          {title}
        </h1>

        <p className="font-sans text-base sm:text-lg text-on-surface-variant leading-relaxed">
          {subtitle}
        </p>
      </header>

      <div className="rounded-2xl bg-surface-container-low border border-outline-variant/35 p-6 sm:p-10 md:p-12 atelier-legal-prose">
        {children}
      </div>
    </article>
  );
}
