import type { JSX } from 'react';
import type { TelemetryVisualSpec } from '../domain/projectsTypes';

interface FrameTelemetryVisualProps {
  readonly spec: TelemetryVisualSpec;
}

export default function FrameTelemetryVisual({ spec }: FrameTelemetryVisualProps): JSX.Element {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-6 relative overflow-hidden flex flex-col justify-between min-h-56 border border-outline-variant/25">
      <div className="flex justify-between items-center gap-2 mb-4">
        <span className="font-mono text-xs text-outline uppercase tracking-wider">
          {spec.title}
        </span>
        <span className="font-mono text-xs text-primary font-semibold">{spec.highlightValue}</span>
      </div>

      <div className="w-full h-24 relative flex items-end">
        <svg
          role="img"
          aria-label={`${spec.title}: ${spec.highlightValue}, ${spec.targetLabel}`}
          className="w-full h-full text-primary"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 300 80"
        >
          <path
            d="M0,60 Q20,58 40,59 T80,60 T120,59 T160,60 T200,60 T240,59 T280,60 L300,59 L300,80 L0,80 Z"
            fill="currentColor"
            fillOpacity="0.08"
          />
          <path
            d="M0,60 Q20,58 40,59 T80,60 T120,59 T160,60 T200,60 T240,59 T280,60 L300,59"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <line
            stroke="currentColor"
            strokeDasharray="4 4"
            strokeOpacity="0.2"
            strokeWidth="1"
            x1="0"
            x2="300"
            y1="40"
            y2="40"
          />
          <line
            stroke="currentColor"
            strokeDasharray="2 2"
            strokeOpacity="0.1"
            strokeWidth="1"
            x1="0"
            x2="300"
            y1="20"
            y2="20"
          />
        </svg>
        <span className="absolute right-0 top-0 font-mono text-xs text-outline opacity-75">
          {spec.targetLabel}
        </span>
      </div>

      <div className="pt-3 flex flex-wrap justify-between items-center gap-2 text-outline">
        <span className="font-mono text-xs">{spec.footerLeft}</span>
        <span className="font-mono text-xs text-secondary">{spec.footerRight}</span>
      </div>
    </div>
  );
}
