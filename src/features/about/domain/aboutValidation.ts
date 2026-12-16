import type {
  AboutActionLink,
  AboutHeroProfile,
  AboutPortrait,
  AboutViewModel,
  CareerMilestone,
  ConnectionBridgeCardData,
  ManifestoPrinciple,
  ToolboxShelf,
} from './aboutTypes';

const EXPECTED_BIO_PARAGRAPHS = 3;
const EXPECTED_PRINCIPLES = 4;
const MIN_MILESTONES = 4;
const EXPECTED_SHELVES = 3;
const EXPECTED_SHELF_ITEMS = 4;
const EXPECTED_HIGHLIGHTS = 3;

export function isNonEmptyText(value: string): boolean {
  return value.trim().length > 0;
}

export function isSafeActionHref(href: string, external: boolean): boolean {
  const trimmed = href.trim();
  if (!trimmed) return false;

  if (external) {
    return trimmed.startsWith('https://') && trimmed.length > 'https://'.length;
  }

  return trimmed.startsWith('/') && !trimmed.startsWith('//');
}

export function isLocalRepositoryPortraitSrc(src: string): boolean {
  const trimmed = src.trim();
  return trimmed.startsWith('/images/') && !trimmed.includes('..');
}

function validateActionLink(link: AboutActionLink, context: string): void {
  if (!isNonEmptyText(link.label)) {
    throw new Error(`Invalid action label in ${context}`);
  }
  if (!isSafeActionHref(link.href, link.external)) {
    throw new Error(`Unsafe action href in ${context}: ${link.href}`);
  }
}

function validatePortrait(portrait: AboutPortrait): void {
  if (!isLocalRepositoryPortraitSrc(portrait.src)) {
    throw new Error(`Portrait must use a local /images/ asset: ${portrait.src}`);
  }
  const fields = [portrait.alt, portrait.monogram, portrait.caption];
  if (!fields.every(isNonEmptyText)) {
    throw new Error('Portrait metadata fields must be non-empty');
  }
}

function validateHero(hero: AboutHeroProfile): void {
  const required = [
    hero.sectionTracker,
    hero.atelierCode,
    hero.headlinePrefix,
    hero.headlineEmphasis,
    hero.headlineSuffix,
    hero.availabilityLabel,
    hero.locationLabel,
  ];
  if (!required.every(isNonEmptyText)) {
    throw new Error('Hero profile contains empty required text');
  }
  if (
    hero.bioParagraphs.length !== EXPECTED_BIO_PARAGRAPHS ||
    !hero.bioParagraphs.every(isNonEmptyText)
  ) {
    throw new Error(`Hero bio must contain exactly ${EXPECTED_BIO_PARAGRAPHS} paragraphs`);
  }
  validatePortrait(hero.portrait);
}

function validatePrinciples(principles: readonly ManifestoPrinciple[]): void {
  if (principles.length !== EXPECTED_PRINCIPLES) {
    throw new Error(`Manifesto must contain exactly ${EXPECTED_PRINCIPLES} principles`);
  }
  for (const item of principles) {
    const fields = [
      item.id,
      item.codeLabel,
      item.title,
      item.description,
      item.footerLeft,
      item.footerRight,
    ];
    if (!fields.every(isNonEmptyText)) {
      throw new Error(`Invalid manifesto principle: ${item.id}`);
    }
  }
}

function validateMilestones(milestones: readonly CareerMilestone[]): void {
  if (milestones.length < MIN_MILESTONES) {
    throw new Error(`Timeline must contain at least ${MIN_MILESTONES} milestones`);
  }
  for (const milestone of milestones) {
    const headerValid = [
      milestone.id,
      milestone.roleAndOrganization,
      milestone.period,
      milestone.contextLabel,
    ].every(isNonEmptyText);
    const bodyValid = milestone.paragraphs.length > 0 && milestone.paragraphs.every(isNonEmptyText);
    const tagsValid = milestone.tags.length > 0 && milestone.tags.every(isNonEmptyText);
    if (!headerValid || !bodyValid || !tagsValid) {
      throw new Error(`Invalid career milestone: ${milestone.id}`);
    }
  }
}

function validateShelves(shelves: readonly ToolboxShelf[]): void {
  if (shelves.length !== EXPECTED_SHELVES) {
    throw new Error(`Toolbox must contain exactly ${EXPECTED_SHELVES} shelves`);
  }
  for (const shelf of shelves) {
    const shelfValid = [shelf.id, shelf.title, shelf.priorityNote].every(isNonEmptyText);
    const itemsValid =
      shelf.items.length === EXPECTED_SHELF_ITEMS &&
      shelf.items.every(
        (item) =>
          isNonEmptyText(item.index) && isNonEmptyText(item.name) && isNonEmptyText(item.note),
      );
    if (!shelfValid || !itemsValid) {
      throw new Error(`Invalid toolbox shelf: ${shelf.id}`);
    }
  }
}

function validateBridgeCard(card: ConnectionBridgeCardData): void {
  const fieldsValid = [card.id, card.eyebrow, card.title, card.description].every(isNonEmptyText);
  const highlightsValid =
    card.highlights.length === EXPECTED_HIGHLIGHTS && card.highlights.every(isNonEmptyText);
  if (!fieldsValid || !highlightsValid) {
    throw new Error(`Invalid connection bridge card: ${card.id}`);
  }
  validateActionLink(card.primaryAction, `${card.id}.primaryAction`);
  if (card.secondaryAction) {
    validateActionLink(card.secondaryAction, `${card.id}.secondaryAction`);
  }
}

export function validateAboutViewModel(model: AboutViewModel): AboutViewModel {
  validateHero(model.hero);
  if (
    ![model.manifesto.eyebrow, model.manifesto.title, model.manifesto.lead].every(isNonEmptyText)
  ) {
    throw new Error('Manifesto section header is incomplete');
  }
  validatePrinciples(model.manifesto.principles);

  if (![model.timeline.eyebrow, model.timeline.title, model.timeline.lead].every(isNonEmptyText)) {
    throw new Error('Timeline section header is incomplete');
  }
  validateMilestones(model.timeline.milestones);

  if (![model.toolbox.eyebrow, model.toolbox.title, model.toolbox.lead].every(isNonEmptyText)) {
    throw new Error('Toolbox section header is incomplete');
  }
  validateShelves(model.toolbox.shelves);

  validateBridgeCard(model.bridge.clientsCard);
  validateBridgeCard(model.bridge.communityCard);

  return model;
}
