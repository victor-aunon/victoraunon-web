import { ArrowRight, Calendar } from 'lucide-react';
import Link from 'next/link';
import type { JSX } from 'react';
import type { CollaborationBridge } from '../domain/projectsTypes';

interface CollaborationBridgeSectionProps {
  readonly bridge: CollaborationBridge;
}

export default function CollaborationBridgeSection({
  bridge,
}: CollaborationBridgeSectionProps): JSX.Element {
  return (
    <section aria-labelledby="collaboration-bridge-heading" className="pt-8 pb-16">
      <div className="bg-surface-container-high border border-outline-variant/35 rounded-xl p-8 lg:p-12 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
        <div className="max-w-2xl flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="text-primary uppercase tracking-widest">{bridge.contextLabel}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
            <span className="text-outline">{bridge.availabilityLabel}</span>
          </div>

          <h2
            id="collaboration-bridge-heading"
            className="font-serif text-3xl sm:text-4xl text-on-surface font-normal leading-tight"
          >
            {bridge.headline}
          </h2>

          <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed">
            {bridge.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
          <Link
            href={bridge.primaryCta.href}
            className="atelier-pressable inline-flex items-center justify-center gap-2 font-sans text-sm sm:text-base font-medium px-6 py-3.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary transition-colors shadow-md"
          >
            <span>{bridge.primaryCta.label}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>

          {bridge.secondaryCta.external ? (
            <a
              href={bridge.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="atelier-pressable inline-flex items-center justify-center gap-2 font-sans text-sm sm:text-base font-medium px-6 py-3.5 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container border border-outline-variant/40 transition-colors"
            >
              <Calendar className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span>{bridge.secondaryCta.label}</span>
            </a>
          ) : (
            <Link
              href={bridge.secondaryCta.href}
              className="atelier-pressable inline-flex items-center justify-center gap-2 font-sans text-sm sm:text-base font-medium px-6 py-3.5 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container border border-outline-variant/40 transition-colors"
            >
              <Calendar className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span>{bridge.secondaryCta.label}</span>
            </Link>
          )}

          <span className="font-mono text-xs text-outline text-center sm:text-left lg:text-center pt-1">
            {bridge.trustFootnote}
          </span>
        </div>
      </div>
    </section>
  );
}
