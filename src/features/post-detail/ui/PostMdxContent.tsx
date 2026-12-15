'use client';

import dynamic from 'next/dynamic';
import type { MDXRemoteProps } from 'next-mdx-remote';
import type { JSX } from 'react';

const PostMdxRemoteRenderer = dynamic(() => import('./PostMdxRemoteRenderer'), {
  ssr: false,
  loading: () => (
    <div aria-busy="true" className="space-y-5 animate-pulse py-2">
      <div className="h-7 w-2/3 rounded bg-surface-container-high" />
      <div className="h-4 w-full rounded bg-surface-container-low" />
      <div className="h-4 w-full rounded bg-surface-container-low" />
      <div className="h-4 w-5/6 rounded bg-surface-container-low" />
      <div className="h-40 w-full rounded-xl bg-surface-container-low border border-outline-variant/30" />
    </div>
  ),
});

interface PostMdxContentProps {
  content: MDXRemoteProps;
}

export default function PostMdxContent({ content }: PostMdxContentProps): JSX.Element {
  return <PostMdxRemoteRenderer content={content} />;
}
