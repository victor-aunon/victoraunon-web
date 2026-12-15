import { TrendingDown } from 'lucide-react';
import type { JSX, ReactNode } from 'react';
import MetricCard, { type MetricCardProps } from './MetricCard';

export type MetricItem = MetricCardProps;

interface MetricsPanelProps {
  title?: string;
  metrics?: readonly MetricItem[];
  children?: ReactNode;
}

export default function MetricsPanel({
  title = 'Comparativa de Rendimiento',
  metrics,
  children,
}: MetricsPanelProps): JSX.Element | null {
  const hasMetricsProp = Array.isArray(metrics) && metrics.length > 0;
  if (!hasMetricsProp && !children) {
    return null;
  }

  return (
    <section
      aria-label={title}
      className="not-prose my-10 rounded-2xl bg-surface-container-low border border-outline-variant/40 overflow-hidden"
    >
      <div className="flex items-center gap-2.5 px-5 py-3.5 bg-surface-container border-b border-outline-variant/30">
        <TrendingDown className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
        <p className="font-mono text-xs uppercase tracking-widest text-on-surface">{title}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-outline-variant/30">
        {hasMetricsProp
          ? metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)
          : children}
      </div>
    </section>
  );
}
