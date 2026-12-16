import { Suspense, type JSX } from 'react';
import type { Metadata } from 'next';
import { getAllPostsMetadata } from 'lib/mdx';
import { PostsList } from 'components/Posts';
import { commonMetadata, commonMetaOpenGraph } from 'app/commonMetadata';
import { getDictionary } from 'src/i18n/getDictionary';
import { buildLocalizedAlternates, getOpenGraphLocale } from 'src/i18n/metadata';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';

interface PostsPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export async function generateMetadata({ params }: PostsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const dict = getDictionary(resolvedLocale);
  const alternates = buildLocalizedAlternates('posts', resolvedLocale);
  const title = `${dict.common.siteName} — ${dict.postsArchive.title}`;

  return {
    ...commonMetadata,
    title,
    description: dict.postsArchive.description,
    alternates,
    openGraph: {
      ...commonMetaOpenGraph,
      url: String(alternates.canonical ?? ''),
      title,
      description: dict.postsArchive.description,
      locale: getOpenGraphLocale(resolvedLocale),
    },
  };
}

export default async function Posts({ params }: PostsPageProps): Promise<JSX.Element> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const allPosts = await getAllPostsMetadata(resolvedLocale);
  return (
    <Suspense>
      <PostsList allPosts={allPosts} />
    </Suspense>
  );
}
