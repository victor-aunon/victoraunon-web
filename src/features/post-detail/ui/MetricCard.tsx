import type { JSX } from 'react';

export interface MetricCardProps {
  label: string;
  value: string;
  previous: string;
  improvement?: string;
}

export default function MetricCard({
  label,
  value,
  previous,
  improvement,
}: MetricCardProps): JSX.Element {
  return (
    <div className="p-5 md:p-6 flex flex-col justify-between gap-3">
      <p className="font-mono text-xs uppercase tracking-wider text-outline">{label}</p>
      <div className="flex items-baseline gap-3 flex-wrap">
        <span className="font-serif text-3xl text-primary leading-none">{value}</span>
        <span className="font-mono text-xs text-outline line-through">{previous}</span>
      </div>
      {improvement ? (
        <span className="inline-flex self-start items-center px-2.5 py-0.5 rounded-full bg-secondary-container/40 border border-secondary/30 font-mono text-xs text-secondary">
          {improvement}
        </span>
      ) : null}
    </div>
  );
}
