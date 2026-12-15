import type { JSX } from 'react';
import type { AtelierAvailability, AvailabilityStatus } from '../domain/servicesTypes';
import { isAvailabilityPulsing } from '../domain/servicesValidation';

interface AvailabilityBadgeProps {
  readonly availability: AtelierAvailability;
  readonly variant: 'header' | 'compact';
}

const STATUS_DOT_STYLES: Record<AvailabilityStatus, string> = {
  disponible: 'bg-secondary',
  limitado: 'bg-primary',
  completo: 'bg-outline',
};

const STATUS_RING_STYLES: Record<AvailabilityStatus, string> = {
  disponible: 'bg-secondary/50',
  limitado: 'bg-primary/50',
  completo: 'bg-outline/30',
};

const STATUS_TEXT_STYLES: Record<AvailabilityStatus, string> = {
  disponible: 'text-secondary',
  limitado: 'text-primary',
  completo: 'text-on-surface-variant',
};

export default function AvailabilityBadge({
  availability,
  variant,
}: AvailabilityBadgeProps): JSX.Element {
  const shouldPulse = isAvailabilityPulsing(availability.status);
  const label = variant === 'header' ? availability.headline : availability.authorBadgeLabel;

  return (
    <span
      data-availability-status={availability.status}
      className={`inline-flex items-center gap-2.5 font-mono text-xs tracking-wide ${STATUS_TEXT_STYLES[availability.status]}`}
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        {shouldPulse ? (
          <span
            data-testid="availability-pulse"
            className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping motion-reduce:animate-none ${STATUS_RING_STYLES[availability.status]}`}
          />
        ) : null}
        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full ${STATUS_DOT_STYLES[availability.status]}`}
        />
      </span>
      <span>{label}</span>
    </span>
  );
}
