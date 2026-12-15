import type { PostDetailCategory, RawPostMetadata, RecommendedArticle } from './postDetailTypes';
import {
  formatPostDetailDate,
  getCategoryLabel,
  resolvePostCategory,
} from './postDetailValidation';

const MAX_RECOMMENDATIONS = 2;

function toRecommendedArticle(post: RawPostMetadata): RecommendedArticle {
  const category = resolvePostCategory(post.category, post.tags ?? []);
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt?.trim() || post.description?.trim() || '',
    category,
    categoryLabel: getCategoryLabel(category),
    formattedDate: formatPostDetailDate(post.date || ''),
    readTime: Math.max(1, Math.round(post.readTime || 1)),
  };
}

function compareCandidates(
  a: RawPostMetadata,
  b: RawPostMetadata,
  currentCategory: PostDetailCategory,
): number {
  const aSame = resolvePostCategory(a.category, a.tags ?? []) === currentCategory ? 1 : 0;
  const bSame = resolvePostCategory(b.category, b.tags ?? []) === currentCategory ? 1 : 0;
  if (aSame !== bSame) return bSame - aSame;
  return (b.date || '').localeCompare(a.date || '');
}

export function selectRecommendedArticles(
  allPosts: readonly RawPostMetadata[],
  currentSlug: string,
  currentCategory: PostDetailCategory,
): readonly RecommendedArticle[] {
  return allPosts
    .filter((post) => post.slug !== currentSlug && Boolean(post.title?.trim()))
    .sort((a, b) => compareCandidates(a, b, currentCategory))
    .slice(0, MAX_RECOMMENDATIONS)
    .map(toRecommendedArticle);
}
