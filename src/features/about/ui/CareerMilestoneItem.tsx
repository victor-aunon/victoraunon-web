import type { JSX } from 'react';
import type { CareerMilestone, MilestoneMarkerTone } from '../domain/aboutTypes';

interface CareerMilestoneItemProps {
  readonly milestone: CareerMilestone;
}

const MARKER_TONE_CLASSES: Record<MilestoneMarkerTone, string> = {
  current: 'bg-primary shadow-md',
  recent: 'bg-secondary-fixed',
  past: 'bg-outline-variant',
  origin: 'bg-surface-bright',
};

const PERIOD_TONE_CLASSES: Record<MilestoneMarkerTone, string> = {
  current: 'text-primary-container font-semibold',
  recent: 'text-on-surface-variant',
  past: 'text-outline',
  origin: 'text-outline',
};

export default function CareerMilestoneItem({ milestone }: CareerMilestoneItemProps): JSX.Element {
  return (
    <li className="relative group">
      <div
        aria-hidden="true"
        className={`absolute -left-6 md:-left-10 mt-1.5 w-3 h-3 rounded-full ring-4 ring-background ${MARKER_TONE_CLASSES[milestone.markerTone]}`}
      />

      <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-1 mb-2">
        <h3 className="font-sans text-xl font-semibold text-on-surface group-hover:text-primary transition-colors tracking-tight">
          {milestone.roleAndOrganization}
        </h3>
        <span className={`font-mono text-xs shrink-0 ${PERIOD_TONE_CLASSES[milestone.markerTone]}`}>
          {milestone.period}
        </span>
      </div>

      <p className="font-mono text-xs text-outline uppercase tracking-wider mb-4">
        {milestone.contextLabel}
      </p>

      <div className="font-sans text-sm md:text-base text-on-surface-variant space-y-3 max-w-3xl leading-relaxed">
        {milestone.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      <ul aria-label="Tecnologías de esta etapa" className="mt-4 flex flex-wrap gap-2">
        {milestone.tags.map((tag) => (
          <li
            key={tag}
            className="px-2.5 py-1 rounded bg-surface-container-high text-on-surface-variant text-xs font-mono border border-outline-variant/30"
          >
            {tag}
          </li>
        ))}
      </ul>
    </li>
  );
}
