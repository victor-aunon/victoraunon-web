import type { JSX } from 'react';
import { getAllPostsMetadata } from 'lib/mdx';
import EditorialHome from 'src/features/home/ui/EditorialHome';

export default async function Home(): Promise<JSX.Element> {
  const allPosts = await getAllPostsMetadata();
  return <EditorialHome posts={allPosts} />;
}
