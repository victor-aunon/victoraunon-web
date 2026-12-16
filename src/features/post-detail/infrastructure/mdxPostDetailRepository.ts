import { getAllPostsMetadata, getRawPostBySlug, type RawMdxPost } from 'lib/mdx';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import type { Post, PostMetadata } from 'types/Post';
import type { RawPostMetadata } from '../domain/postDetailTypes';
import type {
  PostDetailRepository,
  RepositoryReadResult,
} from '../application/postDetailRepository';

function isFileNotFoundError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: unknown }).code === 'ENOENT'
  );
}

export interface MdxLoaderDeps {
  readRawPost: (slug: string, locale?: Locale) => Promise<RawMdxPost>;
  readAllMetadata: (locale?: Locale) => Promise<PostMetadata[]>;
}

const defaultDeps: MdxLoaderDeps = {
  readRawPost: getRawPostBySlug,
  readAllMetadata: getAllPostsMetadata,
};

export function createMdxPostDetailRepository(
  deps: MdxLoaderDeps = defaultDeps,
): PostDetailRepository<Post['content']> {
  return {
    async findBySlug(
      slug: string,
      locale: Locale = DEFAULT_LOCALE,
    ): Promise<RepositoryReadResult<Post['content']>> {
      try {
        const post = await deps.readRawPost(slug, locale);
        return {
          kind: 'found',
          record: {
            slug: post.metadata.slug,
            rawBody: post.rawBody,
            content: post.content,
            metadata: post.metadata as RawPostMetadata,
          },
        };
      } catch (error) {
        if (isFileNotFoundError(error)) {
          return { kind: 'not_found' };
        }
        return {
          kind: 'error',
          reason:
            locale === 'en'
              ? 'Could not read the article content right now.'
              : 'No se pudo leer el contenido del artículo en este momento.',
        };
      }
    },

    async listAllSummaries(locale: Locale = DEFAULT_LOCALE): Promise<readonly RawPostMetadata[]> {
      const posts = await deps.readAllMetadata(locale);
      return posts as RawPostMetadata[];
    },
  };
}

export const mdxPostDetailRepository = createMdxPostDetailRepository();
