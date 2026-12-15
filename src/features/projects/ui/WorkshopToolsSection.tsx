import type { JSX } from 'react';
import type { WorkshopHeader, WorkshopTool } from '../domain/projectsTypes';
import WorkshopToolCard from './WorkshopToolCard';

interface WorkshopToolsSectionProps {
  readonly header: WorkshopHeader;
  readonly tools: readonly WorkshopTool[];
}

export default function WorkshopToolsSection({
  header,
  tools,
}: WorkshopToolsSectionProps): JSX.Element {
  return (
    <section
      id="taller-pruebas"
      aria-labelledby="workshop-tools-heading"
      className="py-14 border-t border-outline-variant/25"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-primary uppercase tracking-widest">{header.eyebrow}</span>
            <span className="w-1 h-1 rounded-full bg-outline" aria-hidden="true" />
            <span className="text-outline">{header.subtitle}</span>
          </div>
          <h2
            id="workshop-tools-heading"
            className="font-serif text-3xl sm:text-4xl text-on-surface font-normal"
          >
            {header.headline}
          </h2>
        </div>

        <p className="font-sans text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
          {header.description}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {tools.map((tool) => (
          <WorkshopToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </section>
  );
}
