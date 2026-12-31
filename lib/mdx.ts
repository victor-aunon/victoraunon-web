import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeHighlight from 'rehype-highlight';
import { serialize } from 'next-mdx-remote/serialize';
import 'highlight.js/styles/atom-one-dark.css';
// Import all common languages for syntax highlighting
import 'highlight.js/lib/common';
import { Post, PostMetadata, PostSummary } from 'types/Post';
import { env } from 'src/config/env';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';

const postsDir = path.join(process.cwd(), 'mdposts');

interface ProcessedPost {
  rawContent: string;
  metadata: Post['metadata'];
}

async function resolveBlurPlaceholder(
  imageUrl: string | undefined,
  existingBlurUrl: string | undefined,
  slug: string,
): Promise<string | undefined> {
  if (!imageUrl || existingBlurUrl) return existingBlurUrl;
  if (env.IS_VERCEL) return imageUrl;

  const publicDir = path.join(process.cwd(), 'public');
  const sourceImagePath = path.join(publicDir, imageUrl);
  if (!fs.existsSync(sourceImagePath)) return existingBlurUrl;

  try {
    const { default: sharp } = await import('sharp');
    const buffer = await sharp(sourceImagePath).resize(20).blur(5).toBuffer();
    return `data:image/jpeg;base64,${buffer.toString('base64')}`;
  } catch (error) {
    console.error(`Error processing blur for post ${slug}`, error);
    return existingBlurUrl;
  }
}

const LOCALE_FILE_SUFFIX_PATTERN = /\.(en|es)\.mdx$/;

function resolvePostFile(
  slug: string,
  locale: Locale,
): {
  readonly fullPath: string;
  readonly resolvedLocale: Locale;
  readonly isFallbackLocale: boolean;
} {
  if (locale !== DEFAULT_LOCALE) {
    const localizedPath = path.join(postsDir, `${slug}.${locale}.mdx`);
    if (fs.existsSync(localizedPath)) {
      return { fullPath: localizedPath, resolvedLocale: locale, isFallbackLocale: false };
    }
  }

  return {
    fullPath: path.join(postsDir, `${slug}.mdx`),
    resolvedLocale: DEFAULT_LOCALE,
    isFallbackLocale: locale !== DEFAULT_LOCALE,
  };
}

async function processPost(slug: string, locale: Locale = DEFAULT_LOCALE): Promise<ProcessedPost> {
  const { fullPath, resolvedLocale, isFallbackLocale } = resolvePostFile(slug, locale);
  const fileContent = fs.readFileSync(fullPath, 'utf-8');
  const { data, content } = matter(fileContent);

  // Estimate reading time
  const cleanContent = content
    .replace(/^import\s.+/gm, '')
    .replace(/^export\s.+/gm, '')
    .replace(/<\/?[A-Za-z0-9]+(?=\s|>).*?\/?>/g, '');

  const stats = readingTime(cleanContent);
  const readTime = Math.ceil(stats.minutes);
  const finalImageBlurURL = await resolveBlurPlaceholder(data.imageUrl, data.imageBlurUrl, slug);

  return {
    rawContent: content,
    metadata: {
      slug,
      title: data.title ?? slug,
      titleEmphasis: data.titleEmphasis,
      notebookNumber: data.notebookNumber,
      author: data.author ?? 'Víctor Auñón',
      authorRole: data.authorRole,
      authorAvatar: data.authorAvatar,
      excerpt: data.excerpt ?? '',
      description: data.description ?? '',
      tags: (data.tags ?? []).sort(),
      date: data.date,
      readTime,
      category: data.category,
      status: data.status,
      imageUrl: data.imageUrl,
      imageBlurUrl: finalImageBlurURL,
      videoUrl: data.videoUrl,
      architectureDiagram: data.architectureDiagram,
      repository: data.repository,
      locale: resolvedLocale,
      isFallbackLocale,
    },
  };
}

export interface RawMdxPost extends Post {
  rawBody: string;
}

export async function getRawPostBySlug(
  slug: string,
  locale: Locale = DEFAULT_LOCALE,
): Promise<RawMdxPost> {
  const { rawContent, metadata } = await processPost(slug, locale);
  const content = await serialize(rawContent, {
    mdxOptions: {
      rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: 'wrap' }], rehypeHighlight],
    },
  });

  return { rawBody: rawContent, content, metadata };
}

export async function getPostBySlug(slug: string, locale: Locale = DEFAULT_LOCALE): Promise<Post> {
  const { content, metadata } = await getRawPostBySlug(slug, locale);
  return { content, metadata };
}

export async function getPostMetadataBySlug(
  slug: string,
  locale: Locale = DEFAULT_LOCALE,
): Promise<PostMetadata> {
  const { metadata } = await processPost(slug, locale);
  return { ...metadata };
}

function isBasePostFile(file: string): boolean {
  return file.endsWith('.mdx') && !LOCALE_FILE_SUFFIX_PATTERN.test(file);
}

export async function getAllPostsMetadata(
  locale: Locale = DEFAULT_LOCALE,
): Promise<PostMetadata[]> {
  const postFiles = fs.readdirSync(postsDir);
  const postsMetaDatas = await Promise.all(
    postFiles
      .filter(isBasePostFile)
      .map((postName) => getPostMetadataBySlug(postName.replace(/\.mdx$/, ''), locale)),
  );

  return postsMetaDatas.sort((post1, post2) => (post1.date > post2.date ? -1 : 1));
}

export function toPostSummary(post: PostMetadata): PostSummary {
  return {
    slug: post.slug,
    title: post.title,
    author: post.author,
    excerpt: post.excerpt,
    description: post.description,
    date: post.date,
    tags: post.tags,
    readTime: post.readTime,
    category: post.category,
    status: post.status,
    imageUrl: post.imageUrl,
    imageBlurUrl: post.imageBlurUrl,
  };
}

export async function getAllPostSummaries(locale: Locale = DEFAULT_LOCALE): Promise<PostSummary[]> {
  const allPosts = await getAllPostsMetadata(locale);
  return allPosts.map(toPostSummary);
}

export interface GetAllPostsSlug {
  slug: PostMetadata['slug'];
}

export function getAllPostsSlug(): GetAllPostsSlug[] {
  const postFiles = fs.readdirSync(postsDir);
  return postFiles.filter(isBasePostFile).map((post) => ({
    slug: post.replace(/\.mdx$/, ''),
  }));
}
