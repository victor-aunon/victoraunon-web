export type AboutAccentTone = 'primary' | 'secondary' | 'tertiary';

export type MilestoneMarkerTone = 'current' | 'recent' | 'past' | 'origin';

export type ToolboxIconKey = 'layers' | 'database' | 'compass';

export type ManifestoNumeral = 'I' | 'II' | 'III' | 'IV';

export interface AboutActionLink {
  readonly label: string;
  readonly href: string;
  readonly external: boolean;
}

export interface AboutPortrait {
  readonly src: string;
  readonly alt: string;
  readonly monogram: string;
  readonly caption: string;
}

export interface AboutHeroProfile {
  readonly sectionTracker: string;
  readonly atelierCode: string;
  readonly headlinePrefix: string;
  readonly headlineEmphasis: string;
  readonly headlineSuffix: string;
  readonly bioParagraphs: readonly string[];
  readonly availabilityLabel: string;
  readonly locationLabel: string;
  readonly portrait: AboutPortrait;
}

export interface ManifestoPrinciple {
  readonly id: string;
  readonly numeral: ManifestoNumeral;
  readonly codeLabel: string;
  readonly title: string;
  readonly description: string;
  readonly footerLeft: string;
  readonly footerRight: string;
}

export interface ManifestoSectionData {
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly principles: readonly ManifestoPrinciple[];
}

export interface CareerMilestone {
  readonly id: string;
  readonly roleAndOrganization: string;
  readonly period: string;
  readonly contextLabel: string;
  readonly paragraphs: readonly string[];
  readonly tags: readonly string[];
  readonly markerTone: MilestoneMarkerTone;
}

export interface TimelineSectionData {
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly milestones: readonly CareerMilestone[];
}

export interface ToolboxItem {
  readonly index: string;
  readonly name: string;
  readonly note: string;
}

export interface ToolboxShelf {
  readonly id: string;
  readonly title: string;
  readonly iconKey: ToolboxIconKey;
  readonly tone: AboutAccentTone;
  readonly items: readonly ToolboxItem[];
  readonly priorityNote: string;
}

export interface ToolboxSectionData {
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly shelves: readonly ToolboxShelf[];
}

export interface ConnectionBridgeCardData {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly tone: 'primary' | 'secondary';
  readonly primaryAction: AboutActionLink;
  readonly secondaryAction?: AboutActionLink;
}

export interface ConnectionBridgeData {
  readonly clientsCard: ConnectionBridgeCardData;
  readonly communityCard: ConnectionBridgeCardData;
}

export interface AboutViewModel {
  readonly hero: AboutHeroProfile;
  readonly manifesto: ManifestoSectionData;
  readonly timeline: TimelineSectionData;
  readonly toolbox: ToolboxSectionData;
  readonly bridge: ConnectionBridgeData;
}

export type AboutViewResult =
  | { readonly status: 'ok'; readonly data: AboutViewModel }
  | { readonly status: 'error'; readonly message: string };
