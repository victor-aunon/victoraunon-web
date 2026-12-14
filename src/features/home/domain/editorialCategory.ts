export type EditorialCategory = 'tutoriales' | 'proyectos' | 'opinion';

export type EditorialFilter = 'all' | EditorialCategory;

export interface EditorialPostInput {
  slug: string;
  title: string;
  author: string;
  excerpt: string;
  description: string;
  date: string;
  tags: string[];
  readTime: number;
  category?: EditorialCategory;
  status?: string;
  imageUrl?: string;
  imageBlurUrl?: string;
}

export interface EditorialArticle extends EditorialPostInput {
  category: EditorialCategory;
  topicLabel: string;
  formattedDate: string;
}

export interface EditorialSectionConfig {
  id: EditorialCategory;
  title: string;
  subtitle: string;
  badgeLabel: string;
  ctaLabel: string;
  accentTone: 'primary' | 'secondary';
}

export const EDITORIAL_SECTIONS: readonly EditorialSectionConfig[] = [
  {
    id: 'tutoriales',
    title: 'Tutoriales Técnicos',
    subtitle: 'Guías paso a paso',
    badgeLabel: 'Tutorial',
    ctaLabel: 'Leer guía',
    accentTone: 'primary',
  },
  {
    id: 'proyectos',
    title: 'Proyectos & Desglose de Arquitectura',
    subtitle: 'Casos de estudio',
    badgeLabel: 'Proyecto',
    ctaLabel: 'Leer estudio de caso',
    accentTone: 'primary',
  },
  {
    id: 'opinion',
    title: 'Opinión & Reflexión Crítica',
    subtitle: 'Ensayos breves',
    badgeLabel: 'Opinión',
    ctaLabel: 'Leer reflexión',
    accentTone: 'secondary',
  },
];

export const EDITORIAL_FILTERS: readonly { id: EditorialFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'tutoriales', label: 'Tutoriales' },
  { id: 'proyectos', label: 'Desglose de Proyectos' },
  { id: 'opinion', label: 'Ensayos & Opinión' },
];

const PROJECT_KEYWORDS = ['proyecto', 'arquitectura', 'case-study', 'rust', 'webaudio', 'sqlite'];
const OPINION_KEYWORDS = ['opinion', 'opinión', 'ensayo', 'reflexion', 'cultura', 'diseño'];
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

function isEditorialCategory(value: unknown): value is EditorialCategory {
  return value === 'tutoriales' || value === 'proyectos' || value === 'opinion';
}

function matchesKeyword(tags: readonly string[], keywords: readonly string[]): boolean {
  const normalized = tags.map((tag) => tag.toLowerCase());
  return normalized.some((tag) => keywords.some((kw) => tag.includes(kw)));
}

export function resolveEditorialCategory(
  explicitCategory?: string,
  tags: readonly string[] = [],
): EditorialCategory {
  if (isEditorialCategory(explicitCategory)) return explicitCategory;
  if (matchesKeyword(tags, PROJECT_KEYWORDS)) return 'proyectos';
  if (matchesKeyword(tags, OPINION_KEYWORDS)) return 'opinion';
  return 'tutoriales';
}

export function formatEditorialDate(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length < 2) return isoDate;
  const year = parts[0];
  const monthIndex = Number.parseInt(parts[1], 10) - 1;
  const monthName = SPANISH_MONTHS[monthIndex];
  if (!monthName || !year) return isoDate;
  return `${monthName} ${year}`;
}

export function deriveTopicLabel(tags: readonly string[]): string {
  if (tags.length === 0) return 'Ingeniería Web';
  return tags.slice(0, 2).join(' / ');
}

export function toEditorialArticle(post: EditorialPostInput): EditorialArticle {
  return {
    ...post,
    category: resolveEditorialCategory(post.category, post.tags),
    topicLabel: deriveTopicLabel(post.tags),
    formattedDate: formatEditorialDate(post.date),
  };
}

export function groupArticlesByCategory(
  posts: readonly EditorialPostInput[],
): Record<EditorialCategory, EditorialArticle[]> {
  const grouped: Record<EditorialCategory, EditorialArticle[]> = {
    tutoriales: [],
    proyectos: [],
    opinion: [],
  };

  for (const post of posts) {
    const article = toEditorialArticle(post);
    grouped[article.category].push(article);
  }

  return grouped;
}

export function getVisibleSections(filter: EditorialFilter): readonly EditorialSectionConfig[] {
  if (filter === 'all') return EDITORIAL_SECTIONS;
  return EDITORIAL_SECTIONS.filter((section) => section.id === filter);
}
