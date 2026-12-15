export type AvailabilityStatus = 'disponible' | 'limitado' | 'completo';

export type PillarIconKey = 'direct' | 'code' | 'performance';

export type ModalityCode = 'A' | 'B' | 'C' | 'D';

export type ExecutionOrder = '01' | '02' | '03' | '04';

export type FitCriterionTone = 'positive' | 'negative';

export interface AtelierAvailability {
  readonly status: AvailabilityStatus;
  readonly headline: string;
  readonly authorBadgeLabel: string;
  readonly responseGuarantee: string;
  readonly ndaGuarantee: string;
}

export interface CraftsmanshipPillar {
  readonly id: string;
  readonly icon: PillarIconKey;
  readonly title: string;
  readonly description: string;
  readonly closingTag: string;
}

export interface ServiceModality {
  readonly id: string;
  readonly code: ModalityCode;
  readonly title: string;
  readonly summary: string;
  readonly featured: boolean;
  readonly badgeLabel?: string;
  readonly deliverables: readonly string[];
  readonly ctaLabel: string;
}

export interface ExecutionStep {
  readonly order: ExecutionOrder;
  readonly title: string;
  readonly description: string;
  readonly metricLabel: string;
}

export interface FitCriterionGroup {
  readonly tone: FitCriterionTone;
  readonly title: string;
  readonly items: readonly string[];
}

export interface FaqEntry {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly defaultOpen: boolean;
}

export interface DirectContactProfile {
  readonly email: string;
  readonly bookingUrl: string;
  readonly bookingIsExternal: boolean;
  readonly bookingCtaLabel: string;
  readonly administrativeNotes: readonly string[];
  readonly authorName: string;
  readonly authorRole: string;
  readonly authorQuote: string;
  readonly authorLocation: string;
  readonly authorPortraitUrl?: string;
  readonly authorInitials: string;
}

export interface ServicesViewModel {
  readonly contextLabel: string;
  readonly referenceCode: string;
  readonly headlinePrefix: string;
  readonly headlineEmphasis: string;
  readonly headlineSuffix: string;
  readonly leadCopy: string;
  readonly availability: AtelierAvailability;
  readonly pillars: readonly CraftsmanshipPillar[];
  readonly modalitiesIntro: string;
  readonly modalities: readonly ServiceModality[];
  readonly executionSteps: readonly ExecutionStep[];
  readonly fitGroups: readonly [FitCriterionGroup, FitCriterionGroup];
  readonly faqs: readonly FaqEntry[];
  readonly contactProfile: DirectContactProfile;
}

export type ServicesDomainErrorCode =
  | 'INVALID_AVAILABILITY'
  | 'INVALID_PILLARS_CARDINALITY'
  | 'INVALID_MODALITIES'
  | 'INVALID_EXECUTION_STEPS'
  | 'INVALID_FIT_GROUPS'
  | 'INVALID_FAQS'
  | 'INVALID_EMAIL'
  | 'INVALID_COPY';

export class ServicesDomainError extends Error {
  readonly code: ServicesDomainErrorCode;

  constructor(code: ServicesDomainErrorCode, message: string) {
    super(message);
    this.name = 'ServicesDomainError';
    this.code = code;
  }
}
