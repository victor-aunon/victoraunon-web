import {
  ServicesDomainError,
  type AtelierAvailability,
  type AvailabilityStatus,
  type CraftsmanshipPillar,
  type DirectContactProfile,
  type ExecutionOrder,
  type ExecutionStep,
  type FaqEntry,
  type FitCriterionGroup,
  type ServiceModality,
  type ServicesViewModel,
} from './servicesTypes';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const VALID_AVAILABILITY_STATUSES: readonly AvailabilityStatus[] = [
  'disponible',
  'limitado',
  'completo',
];
const EXPECTED_STEP_ORDERS: readonly ExecutionOrder[] = ['01', '02', '03', '04'];
const DEFAULT_BOOKING_PATH = '/contact';

function isNonEmpty(value: string | undefined): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function isAvailabilityPulsing(status: AvailabilityStatus): boolean {
  return status !== 'completo';
}

export interface ResolvedBookingTarget {
  readonly url: string;
  readonly isExternal: boolean;
}

export function resolveBookingUrl(rawUrl: string | undefined): ResolvedBookingTarget {
  const trimmed = rawUrl?.trim() ?? '';
  if (!trimmed) {
    return { url: DEFAULT_BOOKING_PATH, isExternal: false };
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return { url: trimmed, isExternal: false };
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return { url: parsed.toString(), isExternal: true };
    }
  } catch {
    return { url: DEFAULT_BOOKING_PATH, isExternal: false };
  }
  return { url: DEFAULT_BOOKING_PATH, isExternal: false };
}

function resolveSafePortraitUrl(rawUrl: string | undefined): string | undefined {
  const trimmed = rawUrl?.trim() ?? '';
  if (!trimmed) return undefined;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.toString() : undefined;
  } catch {
    return undefined;
  }
}

function validateAvailability(availability: AtelierAvailability): AtelierAvailability {
  if (!VALID_AVAILABILITY_STATUSES.includes(availability.status)) {
    throw new ServicesDomainError('INVALID_AVAILABILITY', 'Invalid availability status.');
  }
  const fields = [
    availability.headline,
    availability.authorBadgeLabel,
    availability.responseGuarantee,
    availability.ndaGuarantee,
  ];
  if (!fields.every(isNonEmpty)) {
    throw new ServicesDomainError('INVALID_AVAILABILITY', 'Incomplete availability details.');
  }
  return availability;
}

function validatePillars(pillars: readonly CraftsmanshipPillar[]): readonly CraftsmanshipPillar[] {
  if (pillars.length !== 3) {
    throw new ServicesDomainError('INVALID_PILLARS_CARDINALITY', 'Expected exactly 3 pillars.');
  }
  const allValid = pillars.every(
    (item) =>
      isNonEmpty(item.id) &&
      isNonEmpty(item.title) &&
      isNonEmpty(item.description) &&
      isNonEmpty(item.closingTag),
  );
  if (!allValid) {
    throw new ServicesDomainError('INVALID_PILLARS_CARDINALITY', 'Pillar fields cannot be empty.');
  }
  return pillars;
}

function isModalityValid(modality: ServiceModality): boolean {
  const hasCore =
    isNonEmpty(modality.id) &&
    isNonEmpty(modality.title) &&
    isNonEmpty(modality.summary) &&
    isNonEmpty(modality.ctaLabel);
  return hasCore && modality.deliverables.length === 4 && modality.deliverables.every(isNonEmpty);
}

function validateModalities(modalities: readonly ServiceModality[]): readonly ServiceModality[] {
  if (modalities.length !== 4 || !modalities.every(isModalityValid)) {
    throw new ServicesDomainError(
      'INVALID_MODALITIES',
      'Expected 4 modalities with 4 non-empty deliverables each.',
    );
  }
  const featuredCount = modalities.filter((item) => item.featured).length;
  if (featuredCount > 1) {
    throw new ServicesDomainError('INVALID_MODALITIES', 'At most one modality may be featured.');
  }
  return modalities;
}

function validateExecutionSteps(steps: readonly ExecutionStep[]): readonly ExecutionStep[] {
  if (steps.length !== 4) {
    throw new ServicesDomainError('INVALID_EXECUTION_STEPS', 'Expected exactly 4 execution steps.');
  }
  const valid = steps.every(
    (step, idx) =>
      step.order === EXPECTED_STEP_ORDERS[idx] &&
      isNonEmpty(step.title) &&
      isNonEmpty(step.description) &&
      isNonEmpty(step.metricLabel),
  );
  if (!valid) {
    throw new ServicesDomainError('INVALID_EXECUTION_STEPS', 'Invalid execution step sequence.');
  }
  return steps;
}

function validateFitGroups(
  groups: readonly [FitCriterionGroup, FitCriterionGroup],
): readonly [FitCriterionGroup, FitCriterionGroup] {
  const hasPositive = groups.some((group) => group.tone === 'positive');
  const hasNegative = groups.some((group) => group.tone === 'negative');
  const allValid = groups.every(
    (group) => isNonEmpty(group.title) && group.items.length === 4 && group.items.every(isNonEmpty),
  );
  if (!hasPositive || !hasNegative || !allValid) {
    throw new ServicesDomainError(
      'INVALID_FIT_GROUPS',
      'Expected 1 positive and 1 negative fit group with 4 items each.',
    );
  }
  return groups;
}

function validateFaqs(faqs: readonly FaqEntry[]): readonly FaqEntry[] {
  if (faqs.length !== 5) {
    throw new ServicesDomainError('INVALID_FAQS', 'Expected exactly 5 FAQ entries.');
  }
  const ids = new Set(faqs.map((faq) => faq.id.trim()));
  const valid =
    ids.size === 5 &&
    faqs.every((faq) => isNonEmpty(faq.id) && isNonEmpty(faq.question) && isNonEmpty(faq.answer));
  if (!valid) {
    throw new ServicesDomainError('INVALID_FAQS', 'FAQ entries must have unique IDs and text.');
  }
  return faqs;
}

function validateContactProfile(profile: DirectContactProfile): DirectContactProfile {
  if (!isValidEmail(profile.email)) {
    throw new ServicesDomainError('INVALID_EMAIL', 'Invalid official contact email.');
  }
  const booking = resolveBookingUrl(profile.bookingUrl);
  const portraitUrl = resolveSafePortraitUrl(profile.authorPortraitUrl);
  const coreValid =
    isNonEmpty(profile.bookingCtaLabel) &&
    profile.administrativeNotes.length > 0 &&
    profile.administrativeNotes.every(isNonEmpty) &&
    isNonEmpty(profile.authorName) &&
    isNonEmpty(profile.authorRole) &&
    isNonEmpty(profile.authorQuote) &&
    isNonEmpty(profile.authorLocation) &&
    isNonEmpty(profile.authorInitials);
  if (!coreValid) {
    throw new ServicesDomainError('INVALID_COPY', 'Incomplete contact profile details.');
  }
  return {
    ...profile,
    email: profile.email.trim(),
    bookingUrl: booking.url,
    bookingIsExternal: booking.isExternal,
    authorPortraitUrl: portraitUrl,
  };
}

export function validateServicesViewModel(model: ServicesViewModel): ServicesViewModel {
  const headerFields = [
    model.contextLabel,
    model.referenceCode,
    model.headlinePrefix,
    model.headlineEmphasis,
    model.leadCopy,
    model.modalitiesIntro,
  ];
  if (!headerFields.every(isNonEmpty)) {
    throw new ServicesDomainError('INVALID_COPY', 'Header copy fields cannot be empty.');
  }
  return {
    ...model,
    availability: validateAvailability(model.availability),
    pillars: validatePillars(model.pillars),
    modalities: validateModalities(model.modalities),
    executionSteps: validateExecutionSteps(model.executionSteps),
    fitGroups: validateFitGroups(model.fitGroups),
    faqs: validateFaqs(model.faqs),
    contactProfile: validateContactProfile(model.contactProfile),
  };
}
