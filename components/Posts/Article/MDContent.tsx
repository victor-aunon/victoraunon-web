'use client';
import { MDXRemote, type MDXRemoteProps } from 'next-mdx-remote';
import { CodeFrame } from './CodeFrame';
import PostImage from './PostImage';

import type { JSX } from 'react';

interface MDContentProps {
  content: MDXRemoteProps;
}

export default function MDContent({ content }: MDContentProps): JSX.Element {
  return (
    <>
      <MDXRemote {...content} components={{ CodeFrame, PostImage }} />
    </>
  );
}
