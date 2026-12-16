import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import EditorialHome from 'src/features/home/ui/EditorialHome';
import type { PostMetadata } from 'types/Post';

vi.mock('next/link', () => ({
  __esModule: true,
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

const samplePosts: PostMetadata[] = [
  {
    slug: 'pipeline-render-canvas',
    title: 'Construyendo un pipeline de render sin frameworks',
    author: 'Víctor Auñón',
    excerpt: 'Bucles de renderizado a 60fps con Canvas 2D nativo.',
    description: '',
    date: '2024-10-15',
    tags: ['JavaScript', 'Canvas'],
    readTime: 12,
    category: 'tutoriales',
  },
  {
    slug: 'lumina-audio-webaudio',
    title: 'Lumina Audio: Sintetizador WebAudio interactivo',
    author: 'Víctor Auñón',
    excerpt: 'Grafo de audio polifónico con latencia inferior a 12ms.',
    description: '',
    date: '2024-11-28',
    tags: ['WebAudio API', 'GLSL', 'TypeScript'],
    readTime: 10,
    category: 'proyectos',
    status: 'En producción',
  },
  {
    slug: 'webs-con-peso-tactil',
    title: 'Por qué dejamos de hacer webs con peso táctil',
    author: 'Víctor Auñón',
    excerpt: 'Una defensa de la textura y el ritmo editorial pausado.',
    description: '',
    date: '2024-12-18',
    tags: ['Diseño de Interfaz'],
    readTime: 6,
    category: 'opinion',
  },
];

describe('EditorialHome', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders hero, all three editorial sections, services showcase, and periodic dispatch', () => {
    render(<EditorialHome posts={samplePosts} />);

    expect(screen.getByText(/Bitácora de Ingeniería/i)).toBeInTheDocument();
    expect(screen.getByText('Tutoriales Técnicos')).toBeInTheDocument();
    expect(screen.getByText('Proyectos & Desglose de Arquitectura')).toBeInTheDocument();
    expect(screen.getByText('Opinión & Reflexión Crítica')).toBeInTheDocument();
    expect(screen.getByText(/Consultoría & Desarrollo para Fundadores/i)).toBeInTheDocument();
    expect(screen.getByText(/Despacho Periódico/i)).toBeInTheDocument();
  });

  it('filters visible sections when clicking topic pills', async () => {
    const user = userEvent.setup();
    render(<EditorialHome posts={samplePosts} />);

    await user.click(screen.getByRole('button', { name: 'Desglose de Proyectos' }));

    expect(screen.getByText('Proyectos & Desglose de Arquitectura')).toBeInTheDocument();
    expect(screen.queryByText('Tutoriales Técnicos')).not.toBeInTheDocument();
    expect(screen.queryByText('Opinión & Reflexión Crítica')).not.toBeInTheDocument();
  });

  it('shows a calm empty state when there are no articles', () => {
    render(<EditorialHome posts={[]} />);
    expect(
      screen.getByText(/Todavía no hay publicaciones en esta sección del taller/i),
    ).toBeInTheDocument();
  });

  it('validates and confirms periodic dispatch email submission', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ status: 'subscribed', alreadySubscribed: false }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    const user = userEvent.setup();
    render(<EditorialHome posts={samplePosts} />);

    await user.click(screen.getByRole('button', { name: 'Suscribirme' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/correo electrónico válido/i);
    expect(fetchSpy).not.toHaveBeenCalled();

    await user.type(screen.getByPlaceholderText('tu@correo.com'), 'atelier@example.com');
    await user.click(screen.getByRole('button', { name: 'Suscribirme' }));

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/newsletter',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'atelier@example.com',
          locale: 'es',
          website: '',
        }),
      }),
    );
    expect(await screen.findByRole('status')).toHaveTextContent(
      'Suscripción confirmada. Bienvenido al taller.',
    );
  });

  it('shows rate-limit error message when /api/newsletter responds with 429', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ code: 'RATE_LIMITED' }), {
        status: 429,
        headers: { 'Content-Type': 'application/json', 'Retry-After': '60' },
      }),
    );
    const user = userEvent.setup();
    render(<EditorialHome posts={samplePosts} />);

    await user.type(screen.getByPlaceholderText('tu@correo.com'), 'atelier@example.com');
    await user.click(screen.getByRole('button', { name: 'Suscribirme' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/demasiados intentos/i);
  });

  it('shows network error message when /api/newsletter fetch rejects', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network down'));
    const user = userEvent.setup();
    render(<EditorialHome posts={samplePosts} />);

    await user.type(screen.getByPlaceholderText('tu@correo.com'), 'atelier@example.com');
    await user.click(screen.getByRole('button', { name: 'Suscribirme' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/error de conexión/i);
  });

  it('renders optional cover image on EditorialArticleCard when imageUrl is provided', () => {
    const postsWithImage: PostMetadata[] = [
      {
        ...samplePosts[0],
        imageUrl: '/images/posts/canvas-cover.jpg',
      },
    ];
    render(<EditorialHome posts={postsWithImage} />);

    const img = screen.getByRole('img', {
      name: 'Construyendo un pipeline de render sin frameworks',
    });
    expect(img).toBeInTheDocument();
  });
});
