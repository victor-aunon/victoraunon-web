import { MDXRemoteSerializeResult } from 'next-mdx-remote';

export interface Post {
  content: MDXRemoteSerializeResult<Record<string, unknown>, Record<string, unknown>>;
  metadata: PostMetadata;
}

export type PostCategory = 'tutoriales' | 'proyectos' | 'opinion';

export interface PostMetadata {
  slug: string;
  title: string;
  author: string;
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
}
