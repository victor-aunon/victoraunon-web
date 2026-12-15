import { describe, expect, it, vi } from 'vite-plus/test';
import { createMdxPostDetailRepository } from 'src/features/post-detail/infrastructure/mdxPostDetailRepository';

describe('mdxPostDetailRepository', () => {
  it('maps ENOENT errors to not_found', async () => {
    const enoent = Object.assign(new Error('no such file'), { code: 'ENOENT' });
    const repo = createMdxPostDetailRepository({
      readRawPost: vi.fn().mockRejectedValue(enoent),
      readAllMetadata: vi.fn().mockResolvedValue([]),
    });

    const result = await repo.findBySlug('unknown-post');
    expect(result).toEqual({ kind: 'not_found' });
  });

  it('maps unexpected I/O errors to sanitized storage error', async () => {
    const repo = createMdxPostDetailRepository({
      readRawPost: vi.fn().mockRejectedValue(new Error('EACCES permission denied')),
      readAllMetadata: vi.fn().mockResolvedValue([]),
    });

    const result = await repo.findBySlug('broken-post');
    expect(result.kind).toBe('error');
    if (result.kind === 'error') {
      expect(result.reason).not.toContain('EACCES');
    }
  });
});
