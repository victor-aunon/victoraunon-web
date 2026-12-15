export type ProjectCategory = 'graphics' | 'local-first' | 'open-source' | 'consulting';

export type ProjectFilterId = 'all' | ProjectCategory;

export interface ProjectFilterTab {
  readonly id: ProjectFilterId;
  readonly label: string;
  readonly showTotalCount: boolean;
}

export type ProjectStatusTone = 'secondary' | 'primary';

export interface ProjectStatus {
  readonly label: string;
  readonly tone: ProjectStatusTone;
}

export interface ProjectActionLink {
  readonly label: string;
  readonly href: string;
  readonly variant: 'primary' | 'secondary' | 'muted';
  readonly external: boolean;
}

export interface ProjectMetric {
  readonly value: string;
  readonly previousValue?: string;
  readonly label: string;
  readonly tone: 'primary' | 'secondary' | 'neutral';
}

export type SandboxNodeId = 'elastic-spring' | 'damped-motion' | 'inertial-snap';

export interface SandboxNode {
  readonly id: SandboxNodeId;
  readonly label: string;
  readonly description: string;
  readonly tone: 'surface' | 'primary' | 'secondary';
}

export interface TelemetryVisualSpec {
  readonly kind: 'telemetry';
  readonly title: string;
  readonly highlightValue: string;
  readonly targetLabel: string;
  readonly footerLeft: string;
  readonly footerRight: string;
}

export interface EditorialImageVisualSpec {
  readonly kind: 'editorial-image';
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly fallbackTitle: string;
  readonly badgeLeft: string;
  readonly badgeRight: string;
}

export interface MicroInteractionSandboxSpec {
  readonly kind: 'micro-interaction-sandbox';
  readonly title: string;
  readonly badge: string;
  readonly caption: string;
  readonly nodes: readonly SandboxNode[];
}

export type ProjectVisualSpec =
  | TelemetryVisualSpec
  | EditorialImageVisualSpec
  | MicroInteractionSandboxSpec;

export interface FeaturedProject {
  readonly id: string;
  readonly category: ProjectCategory;
  readonly disciplineLabel: string;
  readonly disciplineTone: 'secondary' | 'primary';
  readonly stackLabel: string;
  readonly period: string;
  readonly status: ProjectStatus;
  readonly title: string;
  readonly engineeringChallenge: string;
  readonly architecturalSolution: string;
  readonly actions: readonly ProjectActionLink[];
  readonly visual: ProjectVisualSpec;
  readonly metrics: readonly ProjectMetric[];
}

export interface WorkshopTool {
  readonly id: string;
  readonly category: ProjectCategory;
  readonly stackBadge: string;
  readonly stars: number;
  readonly name: string;
  readonly description: string;
  readonly actionLabel: string;
  readonly href: string;
}

export interface WorkshopHeader {
  readonly eyebrow: string;
  readonly subtitle: string;
  readonly headline: string;
  readonly description: string;
}

export interface CollaborationBridge {
  readonly contextLabel: string;
  readonly availabilityLabel: string;
  readonly headline: string;
  readonly description: string;
  readonly primaryCta: ProjectActionLink;
  readonly secondaryCta: ProjectActionLink;
  readonly trustFootnote: string;
}

export interface ProjectsCatalogInput {
  readonly contextLabel: string;
  readonly atelierLabel: string;
  readonly headlinePrefix: string;
  readonly headlineEmphasis: string;
  readonly headlineSuffix: string;
  readonly leadCopy: string;
  readonly filterTabs: readonly ProjectFilterTab[];
  readonly featuredProjects: readonly FeaturedProject[];
  readonly workshopHeader: WorkshopHeader;
  readonly workshopTools: readonly WorkshopTool[];
  readonly collaborationBridge: CollaborationBridge;
}

export interface ProjectsViewModel extends ProjectsCatalogInput {
  readonly totalArtifactsCount: number;
}

export class ProjectsValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ProjectsValidationError';
  }
}
