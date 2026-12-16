import { ArrowRight, ArrowUpRight, CheckCircle2, Code2 } from 'lucide-react';
import Link from 'next/link';
import type { JSX } from 'react';
import type { ConnectionBridgeCardData } from '../domain/aboutTypes';

interface ConnectionBridgeCardProps {
  readonly card: ConnectionBridgeCardData;
}

export default function ConnectionBridgeCard({ card }: ConnectionBridgeCardProps): JSX.Element {
  const isPrimary = card.tone === 'primary';

  return (
    <article className="atelier-hover-shell h-full group">
      <div
        className={`atelier-hover-surface relative h-full p-7 md:p-10 rounded-xl bg-surface-container-low border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
          isPrimary
            ? 'border-outline-variant/40 hover:border-primary-container/60'
            : 'border-outline-variant/40 hover:border-outline/50'
        }`}
      >
        <div
          aria-hidden="true"
          className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl pointer-events-none transition-colors duration-500 ${
            isPrimary
              ? 'bg-primary/10 group-hover:bg-primary/20'
              : 'bg-secondary/5 group-hover:bg-secondary/10'
          }`}
        />

        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <span
              aria-hidden="true"
              className={`w-1.5 h-1.5 rounded-full ${isPrimary ? 'bg-primary-container' : 'bg-secondary'}`}
            />
            <span
              className={`font-mono text-xs uppercase tracking-wider ${
                isPrimary ? 'text-primary-container' : 'text-secondary'
              }`}
            >
              {card.eyebrow}
            </span>
          </div>

          <h3 className="font-serif text-2xl md:text-3xl text-on-surface font-normal mb-3 leading-snug">
            {card.title}
          </h3>

          <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed mb-6">
            {card.description}
          </p>

          <ul className="space-y-2.5 mb-8 font-sans text-sm text-on-surface-variant">
            {card.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                {isPrimary ? (
                  <CheckCircle2
                    className="w-4 h-4 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <Code2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex flex-col gap-3">
          {card.primaryAction.external ? (
            <a
              href={card.primaryAction.href}
              target="_blank"
              rel="noopener noreferrer"
              className="atelier-pressable inline-flex items-center justify-between w-full px-5 py-3.5 rounded-lg bg-surface-container-high border border-outline-variant/60 text-on-surface hover:text-primary hover:border-primary-container/40 font-sans text-sm font-semibold transition-colors duration-200"
            >
              <span>{card.primaryAction.label}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={card.primaryAction.href}
              className="atelier-pressable inline-flex items-center justify-between w-full px-5 py-3.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-sans text-sm font-semibold transition-colors duration-200 shadow-md"
            >
              <span>{card.primaryAction.label}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          )}

          {card.secondaryAction ? (
            <a
              href={card.secondaryAction.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-lg border border-outline-variant/30 text-on-surface-variant hover:text-primary hover:border-primary-container/40 font-mono text-xs transition-colors duration-200"
            >
              <span>{card.secondaryAction.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
