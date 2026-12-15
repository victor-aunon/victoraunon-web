import { notFound } from 'next/navigation';
import type { JSX } from 'react';
import { getAllPostsSlug, type GetAllPostsSlug } from 'lib/mdx';
import { loadPostDetail } from 'lib/postDetail';
import EditorialPostDetail from 'src/features/post-detail/ui/EditorialPostDetail';

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PostPage(props: PostPageProps): Promise<JSX.Element> {
  const { slug } = await props.params;
  const result = await loadPostDetail(slug);

  if (result.status === 'not_found') {
    notFound();
  }

  if (result.status === 'storage_error') {
    throw new Error(result.message);
  }

  return <EditorialPostDetail detail={result.detail} content={result.content} />;
}

export function generateStaticParams(): GetAllPostsSlug[] {
  return getAllPostsSlug();
}
