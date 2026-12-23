import { computeTotalArtifactsCount } from './projectsFilter';
import {
  ProjectsValidationError,
  type CollaborationBridge,
  type FeaturedProject,
  type ProjectActionLink,
  type ProjectCategory,
  type ProjectFilterId,
  type ProjectFilterTab,
  type ProjectMetric,
  type ProjectsCatalogInput,
  type ProjectsViewModel,
  type ProjectVisualSpec,
  type WorkshopTool,
} from './projectsTypes';

const ALLOWED_CATEGORIES: ReadonlySet<ProjectCategory> = new Set([
  'graphics',
  'local-first',
  'open-source',
  'consulting',
]);

const ALLOWED_FILTERS: ReadonlySet<ProjectFilterId> = new Set([
  'all',
  'graphics',
  'local-first',
  'open-source',
  'consulting',
]);

function assertNonEmpty(value: string, fieldName: string): void {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new ProjectsValidationError(`Field "${fieldName}" must be a non-empty string.`);
  }
}

export function isSafeProjectHref(href: string): boolean {
  const trimmed = href.trim();
  if (trimmed.length === 0 || trimmed.startsWith('#')) return false;
  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function resolveBookingHref(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (trimmed.length > 0 && isSafeProjectHref(trimmed)) {
    return trimmed;
  }
  return '/contacto';
}

function validateActionLink(link: ProjectActionLink, context: string): void {
  assertNonEmpty(link.label, `${context}.label`);
  if (!isSafeProjectHref(link.href)) {
    throw new ProjectsValidationError(`Unsafe URL in "${context}.href": ${link.href}`);
  }
}

function validateMetric(metric: ProjectMetric, context: string): void {
  assertNonEmpty(metric.value, `${context}.value`);
  assertNonEmpty(metric.label, `${context}.label`);
}

function validateVisualSpec(visual: ProjectVisualSpec, projectId: string): void {
  if (visual.kind === 'telemetry') {
    assertNonEmpty(visual.title, `${projectId}.visual.title`);
    assertNonEmpty(visual.highlightValue, `${projectId}.visual.highlightValue`);
    return;
  }
  if (visual.kind === 'editorial-image') {
    assertNonEmpty(visual.imageAlt, `${projectId}.visual.imageAlt`);
    assertNonEmpty(visual.fallbackTitle, `${projectId}.visual.fallbackTitle`);
    if (visual.imageSrc.trim().length > 0 && !isSafeProjectHref(visual.imageSrc)) {
      throw new ProjectsValidationError(`Unsafe image URL in "${projectId}.visual.imageSrc".`);
    }
    return;
  }
  if (visual.nodes.length !== 3) {
    throw new ProjectsValidationError(`Sandbox visual in "${projectId}" must define 3 nodes.`);
  }
  for (const node of visual.nodes) {
    assertNonEmpty(node.label, `${projectId}.visual.node.label`);
  }
}

function validateFeaturedProject(project: FeaturedProject): void {
  assertNonEmpty(project.id, 'featuredProject.id');
  if (!ALLOWED_CATEGORIES.has(project.category)) {
    throw new ProjectsValidationError(`Invalid category "${project.category}" in ${project.id}.`);
  }
  assertNonEmpty(project.title, `${project.id}.title`);
  assertNonEmpty(project.engineeringChallenge, `${project.id}.engineeringChallenge`);
  assertNonEmpty(project.architecturalSolution, `${project.id}.architecturalSolution`);
  if (project.actions.length < 1) {
    throw new ProjectsValidationError(`Project "${project.id}" must have at least 1 action link.`);
  }
  for (const action of project.actions) {
    validateActionLink(action, `${project.id}.action`);
  }
  if (project.metrics.length < 2 || project.metrics.length > 3) {
    throw new ProjectsValidationError(`Project "${project.id}" must have 2 or 3 metrics.`);
  }
  for (const metric of project.metrics) {
    validateMetric(metric, `${project.id}.metric`);
  }
  validateVisualSpec(project.visual, project.id);
}

function validateFilterTabs(tabs: readonly ProjectFilterTab[]): void {
  if (tabs.length !== 5) {
    throw new ProjectsValidationError('Projects catalog must define exactly 5 filter tabs.');
  }
  const seen = new Set<ProjectFilterId>();
  for (const tab of tabs) {
    if (!ALLOWED_FILTERS.has(tab.id) || seen.has(tab.id)) {
      throw new ProjectsValidationError(`Invalid or duplicate filter tab: "${tab.id}".`);
    }
    seen.add(tab.id);
    assertNonEmpty(tab.label, `filterTab.${tab.id}.label`);
  }
}

function validateWorkshopTools(tools: readonly WorkshopTool[]): void {
  if (tools.length !== 4) {
    throw new ProjectsValidationError('Projects catalog must define exactly 4 workshop tools.');
  }
  for (const tool of tools) {
    assertNonEmpty(tool.id, 'workshopTool.id');
    assertNonEmpty(tool.name, `${tool.id}.name`);
    assertNonEmpty(tool.description, `${tool.id}.description`);
    assertNonEmpty(tool.actionLabel, `${tool.id}.actionLabel`);
    if (!Number.isInteger(tool.stars) || tool.stars < 0) {
      throw new ProjectsValidationError(`Tool "${tool.id}" must have non-negative integer stars.`);
    }
    if (!isSafeProjectHref(tool.href)) {
      throw new ProjectsValidationError(`Unsafe URL in workshop tool "${tool.id}".`);
    }
  }
}

function validateCollaborationBridge(bridge: CollaborationBridge): void {
  assertNonEmpty(bridge.contextLabel, 'collaborationBridge.contextLabel');
  assertNonEmpty(bridge.availabilityLabel, 'collaborationBridge.availabilityLabel');
  assertNonEmpty(bridge.headline, 'collaborationBridge.headline');
  assertNonEmpty(bridge.description, 'collaborationBridge.description');
  validateActionLink(bridge.primaryCta, 'collaborationBridge.primaryCta');
  validateActionLink(bridge.secondaryCta, 'collaborationBridge.secondaryCta');
}

export function validateProjectsCatalog(input: ProjectsCatalogInput): ProjectsViewModel {
  assertNonEmpty(input.contextLabel, 'contextLabel');
  assertNonEmpty(input.atelierLabel, 'atelierLabel');
  assertNonEmpty(input.headlineEmphasis, 'headlineEmphasis');
  assertNonEmpty(input.leadCopy, 'leadCopy');
  validateFilterTabs(input.filterTabs);
  if (input.featuredProjects.length !== 3) {
    throw new ProjectsValidationError('Projects catalog must define exactly 3 featured projects.');
  }
  for (const project of input.featuredProjects) {
    validateFeaturedProject(project);
  }
  validateWorkshopTools(input.workshopTools);
  validateCollaborationBridge(input.collaborationBridge);

  return {
    ...input,
    totalArtifactsCount: computeTotalArtifactsCount(
      input.featuredProjects.length,
      input.workshopTools.length,
    ),
  };
}
