import { getAllPostsMetadata, getRawPostBySlug, type RawMdxPost } from 'lib/mdx';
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
  readRawPost: (slug: string) => Promise<RawMdxPost>;
  readAllMetadata: () => Promise<PostMetadata[]>;
}

const defaultDeps: MdxLoaderDeps = {
  readRawPost: getRawPostBySlug,
  readAllMetadata: getAllPostsMetadata,
};

export function createMdxPostDetailRepository(
  deps: MdxLoaderDeps = defaultDeps,
): PostDetailRepository<Post['content']> {
  return {
    async findBySlug(slug: string): Promise<RepositoryReadResult<Post['content']>> {
      try {
        const post = await deps.readRawPost(slug);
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
          reason: 'No se pudo leer el contenido del artículo en este momento.',
        };
      }
    },

    async listAllSummaries(): Promise<readonly RawPostMetadata[]> {
      const posts = await deps.readAllMetadata();
      return posts as RawPostMetadata[];
    },
  };
}

export const mdxPostDetailRepository = createMdxPostDetailRepository();
