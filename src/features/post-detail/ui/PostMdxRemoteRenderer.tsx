'use client';

import { MDXRemote, type MDXRemoteProps } from 'next-mdx-remote';
import type { ComponentPropsWithoutRef, JSX } from 'react';
import { CodeFrame } from 'components/Posts/Article/CodeFrame';
import PostImage from 'components/Posts/Article/PostImage';
import CodeBlock from './CodeBlock';
import FieldNote from './FieldNote';
import MetricCard from './MetricCard';
import MetricsPanel from './MetricsPanel';

interface PostMdxRemoteRendererProps {
  content: MDXRemoteProps;
}

const editorialMdxComponents = {
  CodeFrame,
  PostImage,
  CodeBlock,
  FieldNote,
  MetricCard,
  MetricsPanel,
  h2: (props: ComponentPropsWithoutRef<'h2'>): JSX.Element => (
    <h2
      {...props}
      className="scroll-mt-28 font-serif text-2xl sm:text-3xl text-on-surface mt-12 mb-5 pb-2 border-b border-outline-variant/25"
    />
  ),
  h3: (props: ComponentPropsWithoutRef<'h3'>): JSX.Element => (
    <h3
      {...props}
      className="scroll-mt-24 font-serif text-xl sm:text-2xl text-on-surface mt-8 mb-3"
    />
  ),
  blockquote: (props: ComponentPropsWithoutRef<'blockquote'>): JSX.Element => (
    <blockquote
      {...props}
      className="my-8 pl-5 py-1 border-l-2 border-primary font-serif italic text-xl leading-relaxed text-on-surface"
    />
  ),
  pre: (props: ComponentPropsWithoutRef<'pre'>): JSX.Element => (
    <CodeBlock>{props.children}</CodeBlock>
  ),
  table: (props: ComponentPropsWithoutRef<'table'>): JSX.Element => (
    <div className="my-8 w-full overflow-x-auto rounded-xl border border-outline-variant/35">
      <table {...props} className="w-full text-left border-collapse" />
    </div>
  ),
};

export default function PostMdxRemoteRenderer({
  content,
}: PostMdxRemoteRendererProps): JSX.Element {
  return (
    <div className="prose prose-invert prose-lg max-w-none font-sans text-on-surface-variant leading-relaxed prose-p:text-on-surface-variant prose-strong:text-on-surface prose-code:text-primary prose-code:font-mono prose-code:text-sm prose-li:list-disc prose-li:text-on-surface-variant prose-a:text-primary">
      <MDXRemote {...content} components={editorialMdxComponents} />
    </div>
  );
}
