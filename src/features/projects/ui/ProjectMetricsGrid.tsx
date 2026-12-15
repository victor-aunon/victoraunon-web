import type { JSX } from 'react';
import type { ProjectMetric } from '../domain/projectsTypes';

interface ProjectMetricsGridProps {
  readonly metrics: readonly ProjectMetric[];
}

function getToneClass(tone: ProjectMetric['tone']): string {
  if (tone === 'primary') return 'text-primary';
  if (tone === 'secondary') return 'text-secondary';
  return 'text-on-surface';
}

export default function ProjectMetricsGrid({ metrics }: ProjectMetricsGridProps): JSX.Element {
  const gridColsClass = metrics.length === 2 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3';

  return (
    <div className={`grid ${gridColsClass} gap-3`}>
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="bg-surface-container-high p-4 rounded-lg flex flex-col justify-between gap-1"
        >
          <div className="flex items-baseline gap-2">
            <span
              className={`font-serif text-2xl sm:text-3xl font-normal ${getToneClass(metric.tone)}`}
            >
              {metric.value}
            </span>
            {metric.previousValue ? (
              <span className="font-mono text-xs text-outline line-through">
                {metric.previousValue}
              </span>
            ) : null}
          </div>
          <span className="font-mono text-xs text-on-surface-variant leading-snug">
            {metric.label}
          </span>
        </div>
      ))}
    </div>
  );
}
