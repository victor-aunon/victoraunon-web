import type { Locale } from 'src/i18n/types';

export type PostDetailCategory = 'tutoriales' | 'proyectos' | 'opinion';

export interface AuthorProfile {
  name: string;
  role: string;
  avatarUrl?: string;
  initials: string;
}

export interface ArchitectureStage {
  step: string;
  label: string;
  detail: string;
  metric: string;
}

export interface ArchitectureDiagram {
  title: string;
  version?: string;
  caption?: string;
  stages: readonly ArchitectureStage[];
}

export interface RepositoryReference {
  name: string;
  url: string;
  branch?: string;
}

export type SocialSharePlatform = 'x' | 'linkedin' | 'whatsapp' | 'telegram';

export interface SocialShareTarget {
  platform: SocialSharePlatform;
  label: string;
  shortLabel: string;
  url: string;
}

export interface TocEntry {
  index: string;
  title: string;
  anchorId: string;
}

export interface RecommendedArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: PostDetailCategory;
  categoryLabel: string;
  formattedDate: string;
  readTime: number;
}

export interface CoverImage {
  url: string;
  blurUrl?: string;
  caption?: string;
}

export interface RawPostMetadata {
  slug: string;
  title: string;
  titleEmphasis?: string;
  notebookNumber?: string;
  author?: string;
  authorRole?: string;
  authorAvatar?: string;
  excerpt?: string;
  description?: string;
  date: string;
  tags: readonly string[];
  readTime: number;
  category?: PostDetailCategory;
  imageUrl?: string;
  imageBlurUrl?: string;
  videoUrl?: string;
  architectureDiagram?: {
    title?: string;
    version?: string;
    caption?: string;
    stages?: readonly Partial<ArchitectureStage>[];
  };
  repository?: {
    name?: string;
    url?: string;
    branch?: string;
  };
  locale?: Locale;
  isFallbackLocale?: boolean;
}

export interface EditorialPostDetail {
  slug: string;
  title: string;
  titleEmphasis?: string;
  excerpt: string;
  category: PostDetailCategory;
  categoryLabel: string;
  notebookNumber?: string;
  formattedDate: string;
  isoDate: string;
  readTime: number;
  author: AuthorProfile;
  coverImage?: CoverImage;
  architectureDiagram?: ArchitectureDiagram;
  toc: readonly TocEntry[];
  repository?: RepositoryReference;
  canonicalUrl: string;
  socialShareTargets: readonly SocialShareTarget[];
  recommendedArticles: readonly RecommendedArticle[];
  locale?: Locale;
  isFallbackLocale?: boolean;
}
