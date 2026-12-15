import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vite-plus/test';
import { getRawPostBySlug } from 'lib/mdx';
import PostMdxRemoteRenderer from 'src/features/post-detail/ui/PostMdxRemoteRenderer';

describe('PostMdxContent integration with next-mdx-remote v6', () => {
  it('renders CodeBlock code content, FieldNote, and MetricsPanel MetricCards from seed-pipeline-render-canvas.mdx', async () => {
    const { content } = await getRawPostBySlug('seed-pipeline-render-canvas');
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
