import { describe, expect, it, vi } from 'vite-plus/test';
import { getPostDetail } from 'src/features/post-detail/application/getPostDetail';
import type { PostDetailRepository } from 'src/features/post-detail/application/postDetailRepository';

function createFakeRepo(
  overrides: Partial<PostDetailRepository<string>> = {},
): PostDetailRepository<string> {
  return {
    findBySlug: vi.fn().mockResolvedValue({
      kind: 'found',
      record: {
        slug: 'demo-post',
        rawBody: '## 1. Primera sección\n\nContenido real.',
        content: 'compiled-mdx',
        metadata: {
          slug: 'demo-post',
          title: 'Demo Post',
          date: '2024-10-15',
          tags: ['Canvas'],
          readTime: 6,
          category: 'tutoriales',
          excerpt: 'Resumen del artículo.',
        },
      },
    }),
    listAllSummaries: vi.fn().mockResolvedValue([
      {
        slug: 'demo-post',
        title: 'Demo Post',
        date: '2024-10-15',
        tags: ['Canvas'],
        readTime: 6,
        category: 'tutoriales',
      },
      {
        slug: 'other-post',
        title: 'Other Post',
        date: '2024-11-01',
        tags: ['React'],
        readTime: 5,
        category: 'tutoriales',
      },
    ]),
    ...overrides,
  };
}

describe('getPostDetail use case', () => {
  it('returns ok with TOC, social share targets, and recommendations', async () => {
    const repo = createFakeRepo();
    const result = await getPostDetail('demo-post', repo);

    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;
    expect(result.detail.toc).toHaveLength(1);
    expect(result.detail.socialShareTargets).toHaveLength(4);
    expect(result.detail.recommendedArticles.map((r) => r.slug)).toEqual(['other-post']);
    expect(result.content).toBe('compiled-mdx');
  });

  it('returns not_found immediately for malformed slugs without calling repository', async () => {
    const findBySlug = vi.fn();
    const repo = createFakeRepo({ findBySlug });
    const result = await getPostDetail('../secret', repo);

    expect(result).toEqual({ status: 'not_found', slug: '../secret' });
    expect(findBySlug).not.toHaveBeenCalled();
  });

  it('returns not_found when repository reports not_found', async () => {
    const repo = createFakeRepo({
      findBySlug: vi.fn().mockResolvedValue({ kind: 'not_found' }),
    });
    const result = await getPostDetail('missing-post', repo);
    expect(result).toEqual({ status: 'not_found', slug: 'missing-post' });
  });

  it('returns storage_error when repository fails or returns corrupted empty body', async () => {
    const failingRepo = createFakeRepo({
      findBySlug: vi.fn().mockResolvedValue({ kind: 'error', reason: 'Disk failure' }),
    });
    const failed = await getPostDetail('demo-post', failingRepo);
    expect(failed.status).toBe('storage_error');

    const corruptRepo = createFakeRepo({
      findBySlug: vi.fn().mockResolvedValue({
        kind: 'found',
        record: {
          slug: 'demo-post',
          rawBody: '   ',
          content: '',
          metadata: {
            slug: 'demo-post',
            title: 'Demo',
            date: '2024-10-15',
            tags: [],
            readTime: 1,
          },
        },
      }),
    });
    const corrupt = await getPostDetail('demo-post', corruptRepo);
    expect(corrupt.status).toBe('storage_error');
  });
});
