import { MDXRemoteSerializeResult } from 'next-mdx-remote';
import type { Locale } from 'src/i18n/types';

export interface Post {
  content: MDXRemoteSerializeResult<Record<string, unknown>, Record<string, unknown>>;
  metadata: PostMetadata;
}

export type PostCategory = 'tutoriales' | 'proyectos' | 'opinion';

export interface PostArchitectureStage {
  step: string;
  label: string;
  detail: string;
  metric: string;
}

export interface PostArchitectureDiagram {
  title: string;
  version?: string;
  caption?: string;
  stages: PostArchitectureStage[];
}

export interface PostRepositoryMetadata {
  name: string;
  url: string;
  branch?: string;
}

export interface PostMetadata {
  slug: string;
  title: string;
  titleEmphasis?: string;
  notebookNumber?: string;
  author: string;
  authorRole?: string;
  authorAvatar?: string;
  excerpt: string;
  description: string;
  date: string;
  tags: string[];
  readTime: number;
  category?: PostCategory;
  status?: string;
  imageUrl?: string;
  imageBlurUrl?: string;
  videoUrl?: string;
  architectureDiagram?: PostArchitectureDiagram;
  repository?: PostRepositoryMetadata;
  locale?: Locale;
  isFallbackLocale?: boolean;
}

export type PostSummary = Pick<
  PostMetadata,
  | 'slug'
  | 'title'
  | 'author'
  | 'excerpt'
  | 'description'
  | 'date'
  | 'tags'
  | 'readTime'
  | 'category'
  | 'status'
  | 'imageUrl'
  | 'imageBlurUrl'
>;
