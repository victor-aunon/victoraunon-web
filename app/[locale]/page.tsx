import type { JSX } from 'react';
import { getAllPostsMetadata } from 'lib/mdx';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import EditorialHome from 'src/features/home/ui/EditorialHome';

interface HomePageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export default async function Home({ params }: HomePageProps): Promise<JSX.Element> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const allPosts = await getAllPostsMetadata(resolvedLocale);
  return <EditorialHome posts={allPosts} locale={resolvedLocale} />;
}
