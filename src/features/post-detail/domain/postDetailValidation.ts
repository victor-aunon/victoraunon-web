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
const CATEGORY_LABELS: Record<PostDetailCategory, string> = {
  tutoriales: 'Tutorial',
  proyectos: 'Proyecto',
  opinion: 'Opinión',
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

export function getCategoryLabel(category: PostDetailCategory): string {
  return CATEGORY_LABELS[category];
}

export function formatPostDetailDate(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length < 2) return isoDate;
  const year = parts[0];
  const monthIndex = Number.parseInt(parts[1], 10) - 1;
  const monthName = SPANISH_MONTHS[monthIndex];
  if (!monthName || !year) return isoDate;
  if (parts.length >= 3) {
    const day = Number.parseInt(parts[2], 10);
    if (!Number.isNaN(day) && day >= 1 && day <= 31) {
      return `${day} de ${monthName.toLowerCase()} de ${year}`;
    }
  }
  return `${monthName} ${year}`;
}

export function normalizeAuthorProfile(metadata: RawPostMetadata): AuthorProfile {
  const name = metadata.author?.trim() || DEFAULT_AUTHOR_NAME;
  const role = metadata.authorRole?.trim() || DEFAULT_AUTHOR_ROLE;
  const avatarUrl = isSafeMediaUrl(metadata.authorAvatar)
    ? metadata.authorAvatar.trim()
    : undefined;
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
): readonly SocialShareTarget[] {
  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedCombined = encodeURIComponent(`${title} — ${canonicalUrl}`);

  return [
    {
      platform: 'x',
      label: 'Compartir en X',
      shortLabel: 'X',
      url: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      platform: 'linkedin',
      label: 'Compartir en LinkedIn',
      shortLabel: 'LinkedIn',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      platform: 'whatsapp',
      label: 'Compartir en WhatsApp',
      shortLabel: 'WhatsApp',
      url: `https://api.whatsapp.com/send?text=${encodedCombined}`,
    },
    {
      platform: 'telegram',
      label: 'Compartir en Telegram',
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

export function buildEditorialPostDetail(input: BuildPostDetailInput): EditorialPostDetail | null {
  const { metadata, rawBody, toc, recommendedArticles, siteOrigin = DEFAULT_SITE_ORIGIN } = input;
  const slug = trimOptional(metadata.slug) ?? '';
  const title = trimOptional(metadata.title) ?? '';
  if (!isValidPostSlug(slug) || !title || !rawBody.trim()) {
    return null;
  }

  const category = resolvePostCategory(metadata.category, metadata.tags);
  const canonicalUrl = `${siteOrigin.replace(/\/$/, '')}/posts/${slug}`;
  const isoDate = metadata.date || '';

  return {
    slug,
    title,
    titleEmphasis: resolveTitleEmphasis(title, metadata.titleEmphasis),
    excerpt: resolveExcerpt(metadata),
    category,
    categoryLabel: getCategoryLabel(category),
    notebookNumber: trimOptional(metadata.notebookNumber),
    formattedDate: formatPostDetailDate(isoDate),
    isoDate,
    readTime: resolveReadTime(metadata.readTime),
    author: normalizeAuthorProfile(metadata),
    coverImage: normalizeCoverImage(metadata),
    architectureDiagram: normalizeArchitectureDiagram(metadata.architectureDiagram),
    toc,
    repository: normalizeRepositoryReference(metadata.repository),
    canonicalUrl,
    socialShareTargets: buildSocialShareTargets(canonicalUrl, title),
    recommendedArticles,
  };
}
