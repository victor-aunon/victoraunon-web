import type { ReactNode, JSX } from 'react';
import Script from 'next/script';
import type { Metadata } from 'next';
import { loadPostMetadataSafe } from 'lib/postDetail';
import { siteConfig, commonMetadata, commonMetaOpenGraph } from 'app/commonMetadata';
import { getDictionary } from 'src/i18n/getDictionary';
import { buildLocalizedAlternates, getOpenGraphLocale } from 'src/i18n/metadata';
import { getLocalizedPath, isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';

const { website, name, siteImage } = siteConfig;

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
      title: `${name} - ${dict.postDetail.notFoundTitle}`,
      robots: 'noindex, follow',
    };
  }

  const publishedTime = safeIsoDate(post.date);
  const alternates = buildLocalizedAlternates('posts', resolvedLocale, slug);
  const metadata: Metadata = {
    ...commonMetadata,
    title: `${name} - ${post.title}`,
    alternates,
    description: post.description || post.excerpt,
    openGraph: {
      ...commonMetaOpenGraph,
      type: 'article',
      locale: getOpenGraphLocale(resolvedLocale),
      title: `${name} - ${post.title}`,
      url: String(alternates.canonical ?? ''),
      authors: [post.author],
      publishedTime,
      description: post.description || post.excerpt,
      tags: post.tags,
      images: [{ url: !post.imageUrl ? siteImage : `https://${website}${post.imageUrl}` }],
    },
  };

  if (post.videoUrl && metadata.openGraph) {
    metadata.openGraph.videos = [{ url: post.videoUrl }];
  }

  return metadata;
}

export default async function Layout(props: LayoutPostProps): Promise<JSX.Element> {
  const { locale, slug } = await props.params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const post = await loadPostMetadataSafe(slug, resolvedLocale);

  if (!post) {
    return <section>{props.children}</section>;
  }

  const aboutPath = getLocalizedPath('about', resolvedLocale);
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    inLanguage: resolvedLocale,
    headline: post.title,
    ...(post.imageUrl ? { image: [`https://${website}${post.imageUrl}`] } : {}),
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <section>{props.children}</section>
    </>
  );
}
