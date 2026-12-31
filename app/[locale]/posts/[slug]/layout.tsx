import type { ReactNode, JSX } from 'react';
import Script from 'next/script';
import type { Metadata } from 'next';
import { loadPostMetadataSafe } from 'lib/postDetail';
import { siteConfig, commonMetadata } from 'app/commonMetadata';
import { getDictionary } from 'src/i18n/getDictionary';
import { buildArticleMetadata, resolveAbsoluteImageUrl } from 'src/i18n/metadata';
import { getLocalizedPath, isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';

const { website, name } = siteConfig;

interface LayoutPostProps {
  readonly params: Promise<{ readonly locale: string; readonly slug: string }>;
  readonly children: ReactNode;
}

function safeIsoDate(dateValue: string): string | undefined {
  const parsed = new Date(dateValue);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}

export async function generateMetadata(props: LayoutPostProps): Promise<Metadata> {
  const { locale, slug } = await props.params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const dict = getDictionary(resolvedLocale);
  const post = await loadPostMetadataSafe(slug, resolvedLocale);

  if (!post) {
    return {
      ...commonMetadata,
      title: `${dict.postDetail.notFoundTitle} — ${name}`,
      robots: 'noindex, follow',
    };
  }

  return buildArticleMetadata({
    slug,
    locale: resolvedLocale,
    title: post.title,
    description: post.description || post.excerpt,
    author: post.author,
    publishedTime: safeIsoDate(post.date),
    section: post.category,
    tags: post.tags,
    imageUrl: post.imageUrl,
    videoUrl: post.videoUrl,
    eyebrow: post.category
      ? `${dict.postsArchive.eyebrow} · ${post.category}`
      : dict.postsArchive.eyebrow,
  });
}

export default async function Layout(props: LayoutPostProps): Promise<JSX.Element> {
  const { locale, slug } = await props.params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const post = await loadPostMetadataSafe(slug, resolvedLocale);

  if (!post) {
    return <section>{props.children}</section>;
  }

  const aboutPath = getLocalizedPath('about', resolvedLocale);
  const resolvedPostImage = resolveAbsoluteImageUrl(post.imageUrl);
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    inLanguage: resolvedLocale,
    headline: post.title,
    ...(resolvedPostImage ? { image: [resolvedPostImage] } : {}),
    ...(safeIsoDate(post.date) ? { datePublished: safeIsoDate(post.date) } : {}),
    author: [
      {
        '@type': 'Person',
        name: post.author,
        url: `https://${website}${aboutPath}`,
      },
    ],
  };

  return (
    <>
      <Script
        id="article-rich-snippet"
        type="application/ld+json"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <section>{props.children}</section>
    </>
  );
}
