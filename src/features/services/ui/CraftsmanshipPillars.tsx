import { Code2, Gauge, Handshake } from 'lucide-react';
import type { JSX } from 'react';
import type { CraftsmanshipPillar, PillarIconKey } from '../domain/servicesTypes';

interface CraftsmanshipPillarsProps {
  readonly pillars: readonly CraftsmanshipPillar[];
}

function renderPillarIcon(icon: PillarIconKey): JSX.Element {
  if (icon === 'direct') {
    return <Handshake className="w-5 h-5 text-primary" aria-hidden="true" />;
  }
  if (icon === 'code') {
    return <Code2 className="w-5 h-5 text-secondary" aria-hidden="true" />;
  }
  return <Gauge className="w-5 h-5 text-tertiary" aria-hidden="true" />;
}

export default function CraftsmanshipPillars({ pillars }: CraftsmanshipPillarsProps): JSX.Element {
  return (
    <section
      aria-labelledby="principios-fundacionales-heading"
      className="flex flex-col gap-8 py-14 border-b border-outline-variant/30"
    >
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          01 / Principios Fundacionales
        </p>
        <h2
          id="principios-fundacionales-heading"
          className="font-serif text-3xl sm:text-4xl text-on-surface font-normal"
        >
          Por qué este modelo de trabajo
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((pillar) => (
          <article
            key={pillar.id}
            className="rounded-xl bg-surface-container-low border border-outline-variant/35 p-6 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col gap-4">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high border border-outline-variant/30 flex items-center justify-center">
                {renderPillarIcon(pillar.icon)}
              </div>
              <h3 className="font-serif text-2xl text-on-surface font-normal leading-snug">
                {pillar.title}
              </h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                {pillar.description}
              </p>
            </div>

            <p className="pt-4 border-t border-outline-variant/25 font-mono text-xs uppercase tracking-wider text-outline">
              {pillar.closingTag}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
