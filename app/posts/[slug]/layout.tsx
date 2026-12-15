import type { ReactNode, JSX } from 'react';
import Script from 'next/script';
import type { Metadata } from 'next';
import { loadPostMetadataSafe } from 'lib/postDetail';
import { siteConfig, commonMetadata, commonMetaOpenGraph } from 'app/commonMetadata';

const { website, name, siteImage } = siteConfig;

interface LayoutPostProps {
  params: Promise<{ slug: string }>;
  children: ReactNode;
}

function safeIsoDate(dateValue: string): string | undefined {
  const parsed = new Date(dateValue);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}

export async function generateMetadata(props: LayoutPostProps): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await loadPostMetadataSafe(slug);

  if (!post) {
    return {
      ...commonMetadata,
      title: `${name} - Artículo no encontrado`,
      robots: 'noindex, follow',
    };
  }

  const publishedTime = safeIsoDate(post.date);
  const metadata: Metadata = {
    ...commonMetadata,
    title: `${name} - ${post.title}`,
    alternates: {
      canonical: `https://${website}/posts/${slug}`,
    },
    description: post.description || post.excerpt,
    openGraph: {
      ...commonMetaOpenGraph,
      type: 'article',
      title: `${name} - ${post.title}`,
      url: `https://${website}/posts/${slug}`,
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
  const { slug } = await props.params;
  const post = await loadPostMetadataSafe(slug);

  if (!post) {
    return <section>{props.children}</section>;
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    ...(post.imageUrl ? { image: [`https://${website}${post.imageUrl}`] } : {}),
    ...(safeIsoDate(post.date) ? { datePublished: safeIsoDate(post.date) } : {}),
    author: [
      {
        '@type': 'Person',
        name: post.author,
        url: `https://${website}/about`,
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
