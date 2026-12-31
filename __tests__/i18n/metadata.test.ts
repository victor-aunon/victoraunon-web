import { describe, expect, it } from 'vite-plus/test';
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  buildArticleMetadata,
  buildOgImageUrl,
  buildPageMetadata,
  resolveAbsoluteImageUrl,
} from 'src/i18n/metadata';

describe('src/i18n/metadata', () => {
  it('builds localized home metadata with distinct canonical og:url for /en and Twitter card', () => {
    const enMeta = buildPageMetadata({
      route: 'home',
      locale: 'en',
      title: 'Víctor Auñón — Software Architecture & Product',
      description: 'Software architecture and applied AI.',
      eyebrow: 'Workshop Notebook',
    });

    expect(enMeta.alternates?.canonical).toBe('https://victoraunon.com/en');
    expect(enMeta.openGraph?.url).toBe('https://victoraunon.com/en');
    expect(enMeta.openGraph?.siteName).toBe('Víctor Auñón');
    expect(enMeta.openGraph?.locale).toBe('en_US');
    expect(enMeta.openGraph?.alternateLocale).toEqual(['es_ES']);

    const images = Array.isArray(enMeta.openGraph?.images) ? enMeta.openGraph.images : [];
    expect(images).toHaveLength(1);
    expect(images[0]).toMatchObject({
      width: OG_IMAGE_WIDTH,
      height: OG_IMAGE_HEIGHT,
      alt: 'Víctor Auñón — Software Architecture & Product',
    });
    expect(String((images[0] as { url: string }).url)).toContain('https://victoraunon.com/api/og?');

    expect(enMeta.twitter).toMatchObject({
      card: 'summary_large_image',
      title: 'Víctor Auñón — Software Architecture & Product',
      description: 'Software architecture and applied AI.',
    });
  });

  it('supports profile OpenGraph type for the About page', () => {
    const aboutMeta = buildPageMetadata({
      route: 'about',
      locale: 'es',
      title: 'Sobre mí — Víctor Auñón',
      description: 'Ingeniero y consultor de arquitectura.',
      eyebrow: 'Sobre mí',
      ogType: 'profile',
    });

    expect(aboutMeta.openGraph).toMatchObject({
      type: 'profile',
      url: 'https://victoraunon.com/sobre-mi',
      locale: 'es_ES',
      alternateLocale: ['en_US'],
      firstName: 'Víctor',
      lastName: 'Auñón',
      username: 'victor-aunon',
    });
  });

  it('builds article metadata with title-first format, section, tags, and dynamic OG fallback', () => {
    const meta = buildArticleMetadata({
      slug: 'arquitectura-frontend',
      locale: 'es',
      title: 'Arquitectura Frontend Moderna',
      description: 'Guía práctica sobre fronteras limpias.',
      author: 'Víctor Auñón',
      publishedTime: '2026-01-10T00:00:00.000Z',
      section: 'tutoriales',
      tags: ['TypeScript', 'Next.js'],
      eyebrow: 'Archivo · tutoriales',
    });

    expect(meta.title).toBe('Arquitectura Frontend Moderna — Víctor Auñón');
    expect(meta.openGraph).toMatchObject({
      type: 'article',
      url: 'https://victoraunon.com/posts/arquitectura-frontend',
      title: 'Arquitectura Frontend Moderna — Víctor Auñón',
      siteName: 'Víctor Auñón',
      locale: 'es_ES',
      alternateLocale: ['en_US'],
      section: 'tutoriales',
      tags: ['TypeScript', 'Next.js'],
      authors: ['Víctor Auñón'],
      publishedTime: '2026-01-10T00:00:00.000Z',
    });

    const images = Array.isArray(meta.openGraph?.images) ? meta.openGraph.images : [];
    expect(images[0]).toMatchObject({
      width: OG_IMAGE_WIDTH,
      height: OG_IMAGE_HEIGHT,
      alt: 'Arquitectura Frontend Moderna',
    });
    expect(String((images[0] as { url: string }).url)).toContain('/api/og?');
    expect(meta.twitter).toMatchObject({
      card: 'summary_large_image',
      title: 'Arquitectura Frontend Moderna — Víctor Auñón',
    });
  });

  it('resolves relative and absolute article image URLs safely', () => {
    expect(resolveAbsoluteImageUrl('/images/post.png')).toBe(
      'https://victoraunon.com/images/post.png',
    );
    expect(resolveAbsoluteImageUrl('https://cdn.example.com/cover.png')).toBe(
      'https://cdn.example.com/cover.png',
    );
    expect(resolveAbsoluteImageUrl('')).toBeUndefined();

    const customImageMeta = buildArticleMetadata({
      slug: 'con-portada',
      locale: 'en',
      title: 'Custom Cover Post',
      description: 'Post with explicit cover image.',
      author: 'Víctor Auñón',
      imageUrl: '/images/test-images/planeta.png',
    });

    const images = Array.isArray(customImageMeta.openGraph?.images)
      ? customImageMeta.openGraph.images
      : [];
    expect(images[0]).toEqual({
      url: 'https://victoraunon.com/images/test-images/planeta.png',
      width: OG_IMAGE_WIDTH,
      height: OG_IMAGE_HEIGHT,
      alt: 'Custom Cover Post',
    });
  });

  it('encodes dynamic OG image query parameters cleanly', () => {
    const url = buildOgImageUrl({
      title: 'Contacto — Víctor Auñón',
      eyebrow: 'Contacto',
      subtitle: 'Hablemos de tu proyecto',
      locale: 'es',
    });

    const parsed = new URL(url);
    expect(parsed.pathname).toBe('/api/og');
    expect(parsed.searchParams.get('title')).toBe('Contacto — Víctor Auñón');
    expect(parsed.searchParams.get('eyebrow')).toBe('Contacto');
    expect(parsed.searchParams.get('subtitle')).toBe('Hablemos de tu proyecto');
    expect(parsed.searchParams.get('locale')).toBe('es');
  });
});
