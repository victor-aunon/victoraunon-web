import type { JSX } from 'react';
import type { ProjectVisualSpec } from '../domain/projectsTypes';
import EditorialImageVisual from './EditorialImageVisual';
import FrameTelemetryVisual from './FrameTelemetryVisual';
import MicroInteractionSandbox from './MicroInteractionSandbox';

interface ProjectVisualPanelProps {
  readonly visual: ProjectVisualSpec;
}

export default function ProjectVisualPanel({ visual }: ProjectVisualPanelProps): JSX.Element {
  if (visual.kind === 'telemetry') {
    return <FrameTelemetryVisual spec={visual} />;
  }
  if (visual.kind === 'editorial-image') {
    return <EditorialImageVisual spec={visual} />;
  }
  return <MicroInteractionSandbox spec={visual} />;
}
