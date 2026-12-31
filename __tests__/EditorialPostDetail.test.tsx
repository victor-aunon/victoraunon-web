import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vite-plus/test';
import type { Post } from 'types/Post';
import type { EditorialPostDetail as EditorialPostDetailModel } from 'src/features/post-detail/domain/postDetailTypes';
import { buildSocialShareTargets } from 'src/features/post-detail/domain/postDetailValidation';
import CodeBlock from 'src/features/post-detail/ui/CodeBlock';
import FieldNote from 'src/features/post-detail/ui/FieldNote';
import MetricsPanel from 'src/features/post-detail/ui/MetricsPanel';

vi.mock('src/features/post-detail/ui/PostMdxContent', () => ({
  __esModule: true,
  default: () => <div data-testid="post-mdx-content">Rendered MDX Prose</div>,
}));

import EditorialPostDetail from 'src/features/post-detail/ui/EditorialPostDetail';

const mockContent = {
  compiledSource: '',
  frontmatter: {},
  scope: {},
} as unknown as Post['content'];

const baseCanonical = 'https://victoraunon.com/posts/seed-pipeline-render-canvas';

const sampleDetail: EditorialPostDetailModel = {
  slug: 'seed-pipeline-render-canvas',
  title: 'Construyendo un pipeline de render sin frameworks: del canvas al buffer',
  titleEmphasis: 'del canvas al buffer',
  excerpt: 'Cómo implementar bucles de renderizado predictivos a 60fps usando Canvas 2D nativo.',
  category: 'tutoriales',
  categoryLabel: 'Tutorial',
  notebookNumber: 'Cuaderno #04',
  formattedDate: '15 de octubre de 2024',
  isoDate: '2024-10-15',
  readTime: 12,
  author: {
    name: 'Víctor Auñón',
    role: 'Ingeniero de Software & Arquitecto Web',
    initials: 'VA',
  },
  architectureDiagram: {
    title: 'Pipeline de Renderizado Predictivo',
    version: 'v2.4 · 60 FPS',
    caption: 'Flujo determinista por frame.',
    stages: [
      { step: '01', label: 'Entrada', detail: 'Snapshot inmutable.', metric: '< 1.8 ms' },
      { step: '02', label: 'Worker', detail: 'Simulación fuera del hilo.', metric: '< 4.2 ms' },
      { step: '03', label: 'Canvas 2D', detail: 'Volcado en un pase.', metric: '< 3.5 ms' },
    ],
  },
  toc: [
    { index: '01', title: 'Separar estado y escena', anchorId: '1-separar-estado-y-escena' },
    { index: '02', title: 'Buffers tipados', anchorId: '2-buffers-tipados' },
  ],
  repository: {
    name: 'victor-aunon/canvas-render-pipeline',
    url: 'https://github.com/victor-aunon/canvas-render-pipeline',
    branch: 'main',
  },
  canonicalUrl: baseCanonical,
  socialShareTargets: buildSocialShareTargets(
    baseCanonical,
    'Construyendo un pipeline de render sin frameworks: del canvas al buffer',
  ),
  recommendedArticles: [
    {
      slug: 'seed-react-server-components-arquitectura',
      title: 'React Server Components desde cero',
      excerpt: 'Frontera cliente-servidor clara.',
      category: 'tutoriales',
      categoryLabel: 'Tutorial',
      formattedDate: '12 de noviembre de 2024',
      readTime: 7,
    },
  ],
};

describe('EditorialPostDetail', () => {
  it('renders header, author initials fallback, architecture diagram, TOC, repository, social share bar, recommendations, and CTA', () => {
    render(<EditorialPostDetail detail={sampleDetail} content={mockContent} />);

    expect(screen.getByRole('link', { name: /Volver a todos los artículos/i })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByText('Cuaderno #04')).toBeInTheDocument();
    expect(screen.getByText('del canvas al buffer').tagName).toBe('EM');
    expect(screen.getByLabelText('Iniciales de Víctor Auñón')).toHaveTextContent('VA');

    expect(screen.getByText('Pipeline de Renderizado Predictivo')).toBeInTheDocument();
    expect(screen.getByText('Sumario del Ensayo')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Separar estado y escena/i })).toHaveAttribute(
      'href',
      '#1-separar-estado-y-escena',
    );
    expect(screen.getByText('REPOSITORIO DEL PATRÓN')).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Compartir en X' })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
    expect(screen.getByRole('link', { name: 'Compartir en LinkedIn' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Compartir en WhatsApp' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Compartir en Telegram' })).toBeInTheDocument();

    expect(screen.getByText('Lecturas recomendadas para continuar')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Hablemos de tu proyecto/i })).toHaveAttribute(
      'href',
      '/contacto',
    );
  });

  it('opens the native OS share sheet on Share click and falls back to clipboard when unavailable', async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'share', {
      value: share,
      configurable: true,
    });
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const { rerender } = render(
      <EditorialPostDetail detail={sampleDetail} content={mockContent} />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Compartir' }));

    await waitFor(() => {
      expect(share).toHaveBeenCalledWith({
        title: sampleDetail.title,
        text: sampleDetail.excerpt,
        url: window.location.href,
      });
    });
    expect(writeText).not.toHaveBeenCalled();

    Object.defineProperty(navigator, 'share', {
      value: undefined,
      configurable: true,
    });
    rerender(<EditorialPostDetail detail={sampleDetail} content={mockContent} />);
    fireEvent.click(screen.getByRole('button', { name: 'Compartir' }));

    await waitFor(() => {
      expect(screen.getByText('¡Enlace copiado!')).toBeInTheDocument();
    });

    const failingWrite = vi.fn().mockRejectedValue(new Error('Denied'));
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: failingWrite },
      configurable: true,
    });

    fireEvent.click(screen.getByRole('button', { name: 'Copiar enlace' }));
    await waitFor(() => {
      expect(screen.getByText('No se pudo copiar automáticamente')).toBeInTheDocument();
    });
  });

  it('omits sidebar and recommended readings cleanly when empty', () => {
    const minimalDetail: EditorialPostDetailModel = {
      ...sampleDetail,
      architectureDiagram: undefined,
      toc: [],
      repository: undefined,
      recommendedArticles: [],
    };
    render(<EditorialPostDetail detail={minimalDetail} content={mockContent} />);

    expect(screen.queryByText('Sumario del Ensayo')).not.toBeInTheDocument();
    expect(screen.queryByText('Lecturas recomendadas para continuar')).not.toBeInTheDocument();
  });

  it('renders CodeBlock with copy feedback, FieldNote, and MetricsPanel', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(
      <>
        <CodeBlock filename="renderLoop.ts">{'const fps = 60;'}</CodeBlock>
        <FieldNote title="Nota de campo">Evita asignaciones dentro del bucle.</FieldNote>
        <MetricsPanel
          metrics={[
            { label: 'Frame time p95', value: '8.4 ms', previous: '24.1 ms', improvement: '-65%' },
          ]}
        />
      </>,
    );

    expect(screen.getByText('renderLoop.ts')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Copiar código' }));
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('const fps = 60;');
      expect(screen.getByText('Copiado')).toBeInTheDocument();
    });

    expect(screen.getByText('Nota de campo')).toBeInTheDocument();
    expect(screen.getByText('8.4 ms')).toBeInTheDocument();
    expect(screen.getByText('24.1 ms')).toHaveClass('line-through');
  });
});
