import type { JSX } from 'react';
import type { TimelineSectionData } from '../domain/aboutTypes';
import CareerMilestoneItem from './CareerMilestoneItem';

interface CareerTimelineSectionProps {
  readonly data: TimelineSectionData;
}

export default function CareerTimelineSection({ data }: CareerTimelineSectionProps): JSX.Element {
  return (
    <section
      aria-labelledby="about-timeline-heading"
      className="relative w-full py-16 md:py-20 border-t border-outline-variant/20"
    >
      <div className="max-w-3xl mb-12">
        <span className="font-mono text-xs text-primary uppercase tracking-widest block mb-2">
          {data.eyebrow}
        </span>
        <h2
          id="about-timeline-heading"
          className="font-serif text-3xl md:text-4xl text-on-surface font-normal tracking-tight mb-4"
        >
          {data.title}
        </h2>
        <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed">
          {data.lead}
        </p>
      </div>

      <ol className="relative pl-6 md:pl-10 space-y-12 before:absolute before:left-1.5 md:before:left-1.5 before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-primary before:via-outline-variant/50 before:to-outline-variant/10">
        {data.milestones.map((milestone) => (
          <CareerMilestoneItem key={milestone.id} milestone={milestone} />
        ))}
      </ol>
    </section>
  );
}
