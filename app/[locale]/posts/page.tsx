import { Suspense, type JSX } from 'react';
import type { Metadata } from 'next';
import { getAllPostsMetadata } from 'lib/mdx';
import { PostsList } from 'components/Posts';
import { getDictionary } from 'src/i18n/getDictionary';
import { buildPageMetadata } from 'src/i18n/metadata';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';

interface PostsPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export async function generateMetadata({ params }: PostsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const dict = getDictionary(resolvedLocale);
  const title = `${dict.postsArchive.title} — ${dict.common.siteName}`;

  return buildPageMetadata({
    route: 'posts',
    locale: resolvedLocale,
    title,
    description: dict.postsArchive.description,
    eyebrow: dict.postsArchive.eyebrow,
  });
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
