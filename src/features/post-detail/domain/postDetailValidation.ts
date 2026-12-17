import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import type {
  ArchitectureDiagram,
  ArchitectureStage,
  AuthorProfile,
  CoverImage,
  EditorialPostDetail,
  PostDetailCategory,
  RawPostMetadata,
  RecommendedArticle,
  RepositoryReference,
  SocialShareTarget,
  TocEntry,
} from './postDetailTypes';

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DEFAULT_AUTHOR_NAME = 'Víctor Auñón';
const DEFAULT_AUTHOR_ROLE = 'Ingeniero de Software & Arquitecto Web';
const DEFAULT_SITE_ORIGIN = 'https://victoraunon.com';

const PROJECT_KEYWORDS = ['proyecto', 'arquitectura', 'case-study', 'rust', 'webaudio', 'sqlite'];
const OPINION_KEYWORDS = ['opinion', 'opinión', 'ensayo', 'reflexion', 'cultura', 'diseño'];
const CATEGORY_LABELS: Record<Locale, Record<PostDetailCategory, string>> = {
  es: {
    tutoriales: 'Tutorial',
    proyectos: 'Proyecto',
    opinion: 'Opinión',
  },
  en: {
    tutoriales: 'Tutorial',
    proyectos: 'Project',
    opinion: 'Opinion',
  },
};
const SPANISH_MONTHS = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];
const ENGLISH_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function isValidPostSlug(slug: string): boolean {
  return SLUG_PATTERN.test(slug.trim());
}

export function isSafeExternalUrl(url: string | undefined): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isSafeMediaUrl(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  return isSafeExternalUrl(trimmed);
}

export function deriveAuthorInitials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
  if (words.length === 0) return 'VA';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

export function resolvePostCategory(
  explicitCategory: string | undefined,
  tags: readonly string[],
): PostDetailCategory {
  if (
    explicitCategory === 'tutoriales' ||
    explicitCategory === 'proyectos' ||
    explicitCategory === 'opinion'
  ) {
    return explicitCategory;
  }
  const normalized = tags.map((tag) => tag.toLowerCase());
  if (normalized.some((tag) => PROJECT_KEYWORDS.some((kw) => tag.includes(kw)))) {
    return 'proyectos';
  }
  if (normalized.some((tag) => OPINION_KEYWORDS.some((kw) => tag.includes(kw)))) {
    return 'opinion';
  }
  return 'tutoriales';
}

export function getCategoryLabel(
  category: PostDetailCategory,
  locale: Locale = DEFAULT_LOCALE,
): string {
  return CATEGORY_LABELS[locale][category];
}

const MONTHS_BY_LOCALE: Record<Locale, readonly string[]> = {
  es: SPANISH_MONTHS,
  en: ENGLISH_MONTHS,
};

function parseValidDay(rawDay: string | undefined): number | null {
  if (!rawDay) return null;
  const day = Number.parseInt(rawDay, 10);
  return !Number.isNaN(day) && day >= 1 && day <= 31 ? day : null;
}

export function formatPostDetailDate(isoDate: string, locale: Locale = DEFAULT_LOCALE): string {
  const [year, rawMonth, rawDay] = isoDate.split('-');
  if (!year || !rawMonth) return isoDate;
  const monthName = MONTHS_BY_LOCALE[locale][Number.parseInt(rawMonth, 10) - 1];
  if (!monthName) return isoDate;
  const day = parseValidDay(rawDay);
  if (day === null) return `${monthName} ${year}`;
  return locale === 'en'
    ? `${monthName} ${day}, ${year}`
    : `${day} de ${monthName.toLowerCase()} de ${year}`;
}

const DEFAULT_AUTHOR_AVATAR_URL = 'https://github.com/victor-aunon.png?size=168';

export function normalizeAuthorProfile(metadata: RawPostMetadata): AuthorProfile {
  const name = metadata.author?.trim() || DEFAULT_AUTHOR_NAME;
  const role = metadata.authorRole?.trim() || DEFAULT_AUTHOR_ROLE;
  const avatarUrl = isSafeMediaUrl(metadata.authorAvatar)
    ? metadata.authorAvatar.trim()
    : DEFAULT_AUTHOR_AVATAR_URL;
  return { name, role, avatarUrl, initials: deriveAuthorInitials(name) };
}

export function normalizeRepositoryReference(
  raw: RawPostMetadata['repository'],
): RepositoryReference | undefined {
  if (!raw?.name?.trim() || !isSafeExternalUrl(raw.url)) return undefined;
  return {
    name: raw.name.trim(),
    url: raw.url.trim(),
    branch: raw.branch?.trim() || undefined,
  };
}

function normalizeStage(
  stage: Partial<ArchitectureStage>,
  index: number,
): ArchitectureStage | null {
  const label = stage.label?.trim();
  const detail = stage.detail?.trim();
  if (!label || !detail) return null;
  return {
    step: stage.step?.trim() || String(index + 1).padStart(2, '0'),
    label,
    detail,
    metric: stage.metric?.trim() || '',
  };
}

function trimOptional(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export function normalizeArchitectureDiagram(
  raw: RawPostMetadata['architectureDiagram'],
): ArchitectureDiagram | undefined {
  const title = trimOptional(raw?.title);
  if (!title || !Array.isArray(raw?.stages)) return undefined;
  const stages = raw.stages
    .map((stage, index) => normalizeStage(stage, index))
    .filter((stage): stage is ArchitectureStage => stage !== null);
  if (stages.length === 0) return undefined;
  return {
    title,
    version: trimOptional(raw.version),
    caption: trimOptional(raw.caption),
    stages,
  };
}

export function buildSocialShareTargets(
  canonicalUrl: string,
  title: string,
  locale: Locale = DEFAULT_LOCALE,
): readonly SocialShareTarget[] {
  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedCombined = encodeURIComponent(`${title} — ${canonicalUrl}`);
  const prefix = locale === 'en' ? 'Share on' : 'Compartir en';

  return [
    {
      platform: 'x',
      label: `${prefix} X`,
      shortLabel: 'X',
      url: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      platform: 'linkedin',
      label: `${prefix} LinkedIn`,
      shortLabel: 'LinkedIn',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      platform: 'whatsapp',
      label: `${prefix} WhatsApp`,
      shortLabel: 'WhatsApp',
      url: `https://api.whatsapp.com/send?text=${encodedCombined}`,
    },
    {
      platform: 'telegram',
      label: `${prefix} Telegram`,
      shortLabel: 'Telegram',
      url: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    },
  ];
}

function normalizeCoverImage(metadata: RawPostMetadata): CoverImage | undefined {
  if (!isSafeMediaUrl(metadata.imageUrl)) return undefined;
  return {
    url: metadata.imageUrl.trim(),
    blurUrl: metadata.imageBlurUrl,
  };
}

export interface BuildPostDetailInput {
  metadata: RawPostMetadata;
  rawBody: string;
  toc: readonly TocEntry[];
  recommendedArticles: readonly RecommendedArticle[];
  siteOrigin?: string;
  locale?: Locale;
}

function resolveTitleEmphasis(title: string, rawEmphasis: string | undefined): string | undefined {
  const emphasis = trimOptional(rawEmphasis);
  return emphasis && title.includes(emphasis) ? emphasis : undefined;
}

function resolveExcerpt(metadata: RawPostMetadata): string {
  return trimOptional(metadata.excerpt) ?? trimOptional(metadata.description) ?? '';
}

function resolveReadTime(readTime: number): number {
  return Math.max(1, Math.round(readTime || 1));
}

function buildCanonicalPostUrl(siteOrigin: string, slug: string, locale: Locale): string {
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
  return `${siteOrigin.replace(/\/$/, '')}${prefix}/posts/${slug}`;
}

export function buildEditorialPostDetail(input: BuildPostDetailInput): EditorialPostDetail | null {
  const { metadata, rawBody, toc, recommendedArticles } = input;
  const locale = input.locale ?? DEFAULT_LOCALE;
  const slug = trimOptional(metadata.slug) ?? '';
  const title = trimOptional(metadata.title) ?? '';
  if (!isValidPostSlug(slug) || !title || !rawBody.trim()) {
    return null;
  }

  const category = resolvePostCategory(metadata.category, metadata.tags);
  const canonicalUrl = buildCanonicalPostUrl(input.siteOrigin ?? DEFAULT_SITE_ORIGIN, slug, locale);
  const isoDate = metadata.date || '';

  return {
    slug,
    title,
    titleEmphasis: resolveTitleEmphasis(title, metadata.titleEmphasis),
    excerpt: resolveExcerpt(metadata),
    category,
    categoryLabel: getCategoryLabel(category, locale),
    notebookNumber: trimOptional(metadata.notebookNumber),
    formattedDate: formatPostDetailDate(isoDate, locale),
    isoDate,
    readTime: resolveReadTime(metadata.readTime),
    author: normalizeAuthorProfile(metadata),
    coverImage: normalizeCoverImage(metadata),
    architectureDiagram: normalizeArchitectureDiagram(metadata.architectureDiagram),
    toc,
    repository: normalizeRepositoryReference(metadata.repository),
    canonicalUrl,
    socialShareTargets: buildSocialShareTargets(canonicalUrl, title, locale),
    recommendedArticles,
    locale: metadata.locale ?? locale,
    isFallbackLocale: Boolean(metadata.isFallbackLocale),
  };
}
