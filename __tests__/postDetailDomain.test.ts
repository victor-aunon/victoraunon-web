import { describe, expect, it } from 'vite-plus/test';
import {
  buildEditorialPostDetail,
  buildSocialShareTargets,
  deriveAuthorInitials,
  isSafeExternalUrl,
  isValidPostSlug,
  normalizeArchitectureDiagram,
  normalizeRepositoryReference,
} from 'src/features/post-detail/domain/postDetailValidation';
import { extractTableOfContents } from 'src/features/post-detail/domain/tableOfContents';
import { selectRecommendedArticles } from 'src/features/post-detail/domain/recommendedArticles';
import { generateHeaderGradient } from 'src/features/post-detail/domain/headerGradient';
import type { RawPostMetadata } from 'src/features/post-detail/domain/postDetailTypes';

describe('postDetailValidation', () => {
  it('validates clean slugs and rejects malformed or path traversal slugs', () => {
    expect(isValidPostSlug('seed-pipeline-render-canvas')).toBe(true);
    expect(isValidPostSlug('post-123')).toBe(true);
    expect(isValidPostSlug('../etc/passwd')).toBe(false);
    expect(isValidPostSlug('slug with spaces')).toBe(false);
    expect(isValidPostSlug('')).toBe(false);
  });

  it('accepts only http/https external URLs and rejects unsafe schemes', () => {
    expect(isSafeExternalUrl('https://github.com/victor-aunon/repo')).toBe(true);
    expect(isSafeExternalUrl('http://example.com')).toBe(true);
    expect(isSafeExternalUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeExternalUrl('data:text/html,hi')).toBe(false);
    expect(isSafeExternalUrl('not-a-url')).toBe(false);
  });

  it('discards repository metadata with unsafe URL', () => {
    expect(
      normalizeRepositoryReference({ name: 'bad/repo', url: 'javascript:alert(1)' }),
    ).toBeUndefined();
    expect(
      normalizeRepositoryReference({
        name: 'victor-aunon/canvas',
        url: 'https://github.com/victor-aunon/canvas',
        branch: 'main',
      }),
    ).toEqual({
      name: 'victor-aunon/canvas',
      url: 'https://github.com/victor-aunon/canvas',
      branch: 'main',
    });
  });

  it('omits architecture diagrams with 0 valid stages', () => {
    expect(normalizeArchitectureDiagram({ title: 'Empty', stages: [] })).toBeUndefined();
    const valid = normalizeArchitectureDiagram({
      title: 'Pipeline',
      stages: [{ step: '01', label: 'Entrada', detail: 'Snapshot', metric: '< 2ms' }],
    });
    expect(valid?.stages).toHaveLength(1);
  });

  it('derives author initials deterministically for avatar fallback', () => {
    expect(deriveAuthorInitials('Víctor Auñón')).toBe('VA');
    expect(deriveAuthorInitials('Ada')).toBe('AD');
    expect(deriveAuthorInitials('   ')).toBe('VA');
  });

  it('builds deterministic encoded social share targets for X, LinkedIn, WhatsApp, and Telegram', () => {
    const targets = buildSocialShareTargets(
      'https://victoraunon.com/posts/demo',
      'Pipeline sin Frameworks',
    );
    expect(targets.map((t) => t.platform)).toEqual(['x', 'linkedin', 'whatsapp', 'telegram']);
    expect(targets[0].url).toContain('https://twitter.com/intent/tweet?');
    expect(targets[1].url).toContain('https://www.linkedin.com/sharing/share-offsite/?url=');
    expect(targets[2].url).toContain('https://api.whatsapp.com/send?text=');
    expect(targets[3].url).toContain('https://t.me/share/url?url=');
    expect(targets[3].url).toContain(encodeURIComponent('Pipeline sin Frameworks'));
  });

  it('returns null when mandatory title, slug, or body is empty', () => {
    const base: RawPostMetadata = {
      slug: 'valid-slug',
      title: 'Valid',
      date: '2024-10-15',
      tags: ['Canvas'],
      readTime: 5,
    };
    expect(
      buildEditorialPostDetail({
        metadata: base,
        rawBody: '   ',
        toc: [],
        recommendedArticles: [],
      }),
    ).toBeNull();
    expect(
      buildEditorialPostDetail({
        metadata: { ...base, title: '' },
        rawBody: 'Body',
        toc: [],
        recommendedArticles: [],
      }),
    ).toBeNull();
  });
});

describe('extractTableOfContents', () => {
  it('extracts level-2 headings with ordinal indices and ignores code fences', () => {
    const md = [
      '# Main Title',
      '## 1. Separar estado y escena',
      '```md',
      '## Heading inside code block',
      '```',
      '### Level 3 ignored',
      '## 2. Buffer en `Float32Array`',
    ].join('\n');

    const toc = extractTableOfContents(md);
    expect(toc).toEqual([
      { index: '01', title: 'Separar estado y escena', anchorId: '1-separar-estado-y-escena' },
      { index: '02', title: 'Buffer en Float32Array', anchorId: '2-buffer-en-float32array' },
    ]);
  });

  it('returns empty array for short posts with no H2 headings', () => {
    expect(extractTableOfContents('# Short post\n\nJust a paragraph.')).toEqual([]);
  });
});

describe('selectRecommendedArticles', () => {
  const samplePosts: RawPostMetadata[] = [
    {
      slug: 'current',
      title: 'Current',
      date: '2025-01-10',
      tags: [],
      readTime: 4,
      category: 'tutoriales',
    },
    {
      slug: 'same-old',
      title: 'Same Old',
      date: '2024-09-01',
      tags: [],
      readTime: 5,
      category: 'tutoriales',
    },
    {
      slug: 'same-new',
      title: 'Same New',
      date: '2024-11-01',
      tags: [],
      readTime: 6,
      category: 'tutoriales',
    },
    {
      slug: 'other-new',
      title: 'Other New',
      date: '2025-02-01',
      tags: [],
      readTime: 3,
      category: 'opinion',
    },
  ];

  it('excludes current slug, prioritizes same category then newest date, and caps at 2', () => {
    const recommended = selectRecommendedArticles(samplePosts, 'current', 'tutoriales');
    expect(recommended.map((item) => item.slug)).toEqual(['same-new', 'same-old']);
  });

  it('returns empty array when no other articles exist', () => {
    expect(selectRecommendedArticles([samplePosts[0]], 'current', 'tutoriales')).toEqual([]);
  });
});

describe('generateHeaderGradient', () => {
  it('generates deterministic multi-layer CSS gradients that vary across slugs', () => {
    const firstA = generateHeaderGradient('seed-pipeline-render-canvas');
    const firstB = generateHeaderGradient('seed-pipeline-render-canvas');
    const second = generateHeaderGradient('seed-react-server-components-arquitectura');

    expect(firstA).toEqual(firstB);
    expect(firstA.backgroundImage).toContain('radial-gradient');
    expect(firstA.backgroundImage).toContain('linear-gradient');
    expect(firstA.backgroundImage).not.toEqual(second.backgroundImage);
  });
});
