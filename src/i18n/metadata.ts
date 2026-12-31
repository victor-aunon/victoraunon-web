import type { Metadata } from 'next';
import { commonMetadata, commonMetaOpenGraph, siteConfig } from 'app/commonMetadata';
import { getLocalizedPath } from './routing';
import type { Locale, RouteKey } from './types';

export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export interface LocalizedAlternates {
  readonly canonical: string;
  readonly languages: {
    readonly es: string;
    readonly en: string;
    readonly 'x-default': string;
  };
}

export interface OgImageParams {
  readonly title: string;
  readonly eyebrow?: string;
  readonly subtitle?: string;
  readonly locale: Locale;
}

export interface PageMetadataOptions {
  readonly route: RouteKey;
  readonly locale: Locale;
  readonly title: string;
  readonly description: string;
  readonly subPath?: string;
  readonly eyebrow?: string;
  readonly ogType?: 'website' | 'profile';
  readonly robots?: Metadata['robots'];
}

export interface ArticleMetadataOptions {
  readonly slug: string;
  readonly locale: Locale;
  readonly title: string;
  readonly description: string;
  readonly author: string;
  readonly publishedTime?: string;
  readonly section?: string;
  readonly tags?: readonly string[];
  readonly imageUrl?: string;
  readonly videoUrl?: string;
  readonly eyebrow?: string;
}

export function getOpenGraphLocale(locale: Locale): string {
  return locale === 'en' ? 'en_US' : 'es_ES';
}

export function getOpenGraphAlternateLocale(locale: Locale): string {
  return locale === 'en' ? 'es_ES' : 'en_US';
}

export function buildLocalizedAlternates(
  route: RouteKey,
  locale: Locale,
  subPath = '',
): LocalizedAlternates {
  const origin = `https://${siteConfig.website}`;
  const esPath = getLocalizedPath(route, 'es', subPath);
  const enPath = getLocalizedPath(route, 'en', subPath);
  const canonicalPath = locale === 'en' ? enPath : esPath;

  return {
    canonical: `${origin}${canonicalPath === '/' ? '' : canonicalPath}`,
    languages: {
      es: `${origin}${esPath === '/' ? '' : esPath}`,
      en: `${origin}${enPath}`,
      'x-default': `${origin}${esPath === '/' ? '' : esPath}`,
    },
  };
}

export function buildOgImageUrl(params: OgImageParams): string {
  const url = new URL(`https://${siteConfig.website}/api/og`);
  url.searchParams.set('title', params.title);
  url.searchParams.set('locale', params.locale);
  if (params.eyebrow) {
    url.searchParams.set('eyebrow', params.eyebrow);
  }
  if (params.subtitle) {
    url.searchParams.set('subtitle', params.subtitle);
  }
  return url.toString();
}

export function resolveAbsoluteImageUrl(imageUrl?: string): string | undefined {
  const trimmed = imageUrl?.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed;
  }
  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `https://${siteConfig.website}${normalizedPath}`;
}

function buildBaseOpenGraph(params: {
  readonly url: string;
  readonly title: string;
  readonly description: string;
  readonly locale: Locale;
  readonly imageUrl: string;
  readonly imageAlt: string;
}) {
  return {
    ...commonMetaOpenGraph,
    url: params.url,
    title: params.title,
    description: params.description,
    siteName: siteConfig.name,
    locale: getOpenGraphLocale(params.locale),
    alternateLocale: [getOpenGraphAlternateLocale(params.locale)],
    images: [
      {
        url: params.imageUrl,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: params.imageAlt,
      },
    ],
  };
}

export function buildPageMetadata(options: PageMetadataOptions): Metadata {
  const alternates = buildLocalizedAlternates(options.route, options.locale, options.subPath);
  const ogImageUrl = buildOgImageUrl({
    title: options.title,
    eyebrow: options.eyebrow,
    subtitle: options.description,
    locale: options.locale,
  });

  const baseOpenGraph = buildBaseOpenGraph({
    url: alternates.canonical,
    title: options.title,
    description: options.description,
    locale: options.locale,
    imageUrl: ogImageUrl,
    imageAlt: options.title,
  });

  const openGraph: Metadata['openGraph'] =
    options.ogType === 'profile'
      ? {
          ...baseOpenGraph,
          type: 'profile',
          firstName: 'Víctor',
          lastName: 'Auñón',
          username: 'victor-aunon',
        }
      : { ...baseOpenGraph, type: 'website' };

  return {
    ...commonMetadata,
    title: options.title,
    description: options.description,
    alternates,
    ...(options.robots ? { robots: options.robots } : {}),
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title: options.title,
      description: options.description,
      images: [ogImageUrl],
    },
  };
}

export function buildArticleMetadata(options: ArticleMetadataOptions): Metadata {
  const alternates = buildLocalizedAlternates('posts', options.locale, options.slug);
  const fullTitle = `${options.title} — ${siteConfig.name}`;
  const ogImageUrl =
    resolveAbsoluteImageUrl(options.imageUrl) ??
    buildOgImageUrl({
      title: options.title,
      eyebrow: options.eyebrow,
      subtitle: options.description,
      locale: options.locale,
    });

  const baseOpenGraph = buildBaseOpenGraph({
    url: alternates.canonical,
    title: fullTitle,
    description: options.description,
    locale: options.locale,
    imageUrl: ogImageUrl,
    imageAlt: options.title,
  });

  return {
    ...commonMetadata,
    title: fullTitle,
    description: options.description,
    alternates,
    openGraph: {
      ...baseOpenGraph,
      type: 'article',
      authors: [options.author],
      ...(options.publishedTime ? { publishedTime: options.publishedTime } : {}),
      ...(options.section ? { section: options.section } : {}),
      ...(options.tags && options.tags.length > 0 ? { tags: [...options.tags] } : {}),
      ...(options.videoUrl ? { videos: [{ url: options.videoUrl }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: options.description,
      images: [ogImageUrl],
    },
  };
}
