import { describe, expect, it } from 'vite-plus/test';
import { getAllPostsMetadata, getAllPostsSlug, getPostMetadataBySlug } from 'lib/mdx';

describe('bilingual MDX support', () => {
  it('lists only base post slugs without locale suffix duplicates', () => {
    const slugs = getAllPostsSlug().map((entry) => entry.slug);
    expect(slugs.length).toBeGreaterThan(0);
    for (const slug of slugs) {
      expect(slug).not.toMatch(/\.(en|es)$/);
    }
  });

  it('marks Spanish fallback when an English .en.mdx file does not exist yet', async () => {
    const [first] = getAllPostsSlug();
    const esMeta = await getPostMetadataBySlug(first.slug, 'es');
    const enMeta = await getPostMetadataBySlug(first.slug, 'en');

    expect(esMeta.isFallbackLocale).toBe(false);
    expect(esMeta.locale).toBe('es');
    expect(enMeta.slug).toBe(first.slug);
    expect(enMeta.isFallbackLocale).toBe(true);
  });

  it('loads post list metadata for both locales', async () => {
    const esPosts = await getAllPostsMetadata('es');
    const enPosts = await getAllPostsMetadata('en');
    expect(enPosts.length).toBe(esPosts.length);
  });
});
