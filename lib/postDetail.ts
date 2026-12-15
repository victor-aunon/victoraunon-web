import { getPostMetadataBySlug } from 'lib/mdx';
import type { Post, PostMetadata } from 'types/Post';
import { getPostDetail } from 'src/features/post-detail/application/getPostDetail';
import type { GetPostDetailResult } from 'src/features/post-detail/application/postDetailRepository';
import { isValidPostSlug } from 'src/features/post-detail/domain/postDetailValidation';
import { mdxPostDetailRepository } from 'src/features/post-detail/infrastructure/mdxPostDetailRepository';

export async function loadPostDetail(slug: string): Promise<GetPostDetailResult<Post['content']>> {
  return getPostDetail(slug, mdxPostDetailRepository);
}

export async function loadPostMetadataSafe(slug: string): Promise<PostMetadata | null> {
  const normalizedSlug = slug.trim();
  if (!isValidPostSlug(normalizedSlug)) return null;
  try {
    return await getPostMetadataBySlug(normalizedSlug);
  } catch {
    return null;
  }
}
