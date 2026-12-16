import { notFound } from 'next/navigation';
import type { JSX } from 'react';
import { getAllPostsSlug, type GetAllPostsSlug } from 'lib/mdx';
import { loadPostDetail } from 'lib/postDetail';
import { env } from 'src/config/env';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import EditorialPostDetail from 'src/features/post-detail/ui/EditorialPostDetail';

interface PostPageProps {
  readonly params: Promise<{ readonly locale: string; readonly slug: string }>;
}

export default async function PostPage(props: PostPageProps): Promise<JSX.Element> {
  const { locale, slug } = await props.params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const result = await loadPostDetail(slug, resolvedLocale);

  if (result.status === 'not_found') {
    notFound();
  }

  if (result.status === 'storage_error') {
    throw new Error(result.message);
  }

  return (
    <EditorialPostDetail
      detail={result.detail}
      content={result.content}
      disqusShortname={env.DISQUS_SHORTNAME}
    />
  );
}

export function generateStaticParams(): GetAllPostsSlug[] {
  return getAllPostsSlug();
}
