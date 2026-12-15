import {
  buildEditorialPostDetail,
  isValidPostSlug,
  resolvePostCategory,
} from '../domain/postDetailValidation';
import { extractTableOfContents } from '../domain/tableOfContents';
import { selectRecommendedArticles } from '../domain/recommendedArticles';
import type { GetPostDetailResult, PostDetailRepository } from './postDetailRepository';

async function loadSafeSummaries<TContent>(
  repository: PostDetailRepository<TContent>,
): Promise<ReturnType<PostDetailRepository<TContent>['listAllSummaries']>> {
  try {
    return await repository.listAllSummaries();
  } catch {
    return [];
  }
}

export async function getPostDetail<TContent>(
  slug: string,
  repository: PostDetailRepository<TContent>,
): Promise<GetPostDetailResult<TContent>> {
  const normalizedSlug = slug.trim();
  if (!isValidPostSlug(normalizedSlug)) {
    return { status: 'not_found', slug: normalizedSlug };
  }

  const readResult = await repository.findBySlug(normalizedSlug);
  if (readResult.kind === 'not_found') {
    return { status: 'not_found', slug: normalizedSlug };
  }
  if (readResult.kind === 'error') {
    return { status: 'storage_error', slug: normalizedSlug, message: readResult.reason };
  }

  const { record } = readResult;
  const toc = extractTableOfContents(record.rawBody);
  const category = resolvePostCategory(record.metadata.category, record.metadata.tags ?? []);
  const allSummaries = await loadSafeSummaries(repository);
  const recommendedArticles = selectRecommendedArticles(allSummaries, normalizedSlug, category);

  const detail = buildEditorialPostDetail({
    metadata: record.metadata,
    rawBody: record.rawBody,
    toc,
    recommendedArticles,
  });

  if (!detail) {
    return {
      status: 'storage_error',
      slug: normalizedSlug,
      message: 'El artículo contiene metadatos o cuerpo obligatorios incompletos.',
    };
  }

  return { status: 'ok', detail, content: record.content };
}
