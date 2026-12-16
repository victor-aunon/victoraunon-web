import { render, screen } from '@testing-library/react';
import { serialize } from 'next-mdx-remote/serialize';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import { describe, expect, it } from 'vite-plus/test';
import seedArticles from 'src/features/home/domain/seed-articles.json';
import PostMdxRemoteRenderer from 'src/features/post-detail/ui/PostMdxRemoteRenderer';

describe('PostMdxContent integration with next-mdx-remote v6', () => {
  it('renders CodeBlock code content, FieldNote, and MetricsPanel MetricCards from seed-pipeline-render-canvas fixture', async () => {
    const showcaseArticle = seedArticles.find(
      (article) => article.slug === 'seed-pipeline-render-canvas',
    );
    expect(showcaseArticle).toBeDefined();

    const content = await serialize(showcaseArticle?.body ?? '', {
      mdxOptions: {
        rehypePlugins: [
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: 'wrap' }],
          rehypeHighlight,
        ],
      },
    });

    render(<PostMdxRemoteRenderer content={content} />);

    expect(screen.getByText('src/engine/renderLoop.ts')).toBeInTheDocument();
    expect(screen.getByText(/createRenderLoop/)).toBeInTheDocument();
    expect(screen.getByText('src/engine/bufferTransfer.ts')).toBeInTheDocument();
    expect(screen.getByText(/swapAndTransfer/)).toBeInTheDocument();

    expect(screen.getByText('Nota de campo · Presupuesto de memoria')).toBeInTheDocument();

    expect(screen.getByText('Benchmarks en escena de 2.500 entidades (p95)')).toBeInTheDocument();
    expect(screen.getByText('8.4 ms')).toBeInTheDocument();
    expect(screen.getByText('24.1 ms')).toHaveClass('line-through');
    expect(screen.getByText('-65% latencia')).toBeInTheDocument();
    expect(screen.getByText('11.2 MB')).toBeInTheDocument();
  });
});
