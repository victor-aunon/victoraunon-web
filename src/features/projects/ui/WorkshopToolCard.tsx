import { ArrowUpRight, Star } from 'lucide-react';
import type { JSX } from 'react';
import type { WorkshopTool } from '../domain/projectsTypes';

interface WorkshopToolCardProps {
  readonly tool: WorkshopTool;
}

export default function WorkshopToolCard({ tool }: WorkshopToolCardProps): JSX.Element {
  return (
    <article className="atelier-hover-shell h-full">
      <div className="atelier-hover-surface h-full bg-surface-container-low hover:bg-surface-container border border-outline-variant/25 hover:border-primary/30 p-6 rounded-xl flex flex-col justify-between gap-5">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant">
              {tool.stackBadge}
            </span>
            <span
              aria-label={`${tool.stars} estrellas en GitHub`}
              className="inline-flex items-center gap-1 font-mono text-xs text-primary"
            >
              <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>{tool.stars}</span>
            </span>
          </div>

          <h3 className="font-mono text-base font-semibold text-on-surface">{tool.name}</h3>

          <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
            {tool.description}
          </p>
        </div>

        <a
          href={tool.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-xs text-primary hover:text-primary-fixed hover:underline transition-colors"
        >
          <span>{tool.actionLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
