import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vite-plus/test';
import { validateProjectsCatalog } from 'src/features/projects/domain/projectsValidation';
import { PROJECTS_CATALOG_DATA } from 'src/features/projects/infrastructure/projectsCatalogData';
import EditorialProjectsView from 'src/features/projects/ui/EditorialProjectsView';
import ProjectsErrorState from 'src/features/projects/ui/ProjectsErrorState';

vi.mock('next/link', () => ({
  __esModule: true,
  default: ({
    href,
    children,
    className,
  }: {
    href: string;
    children: React.ReactNode;
    className?: string;
  }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

const validViewModel = validateProjectsCatalog(PROJECTS_CATALOG_DATA);

describe('EditorialProjectsView', () => {
  it('renders hero, dynamic total count badge (7), 3 featured case studies, 4 workshop tools, and collaboration bridge', () => {
    render(<EditorialProjectsView data={validViewModel} />);

    expect(screen.getByText('01 / Índice de Artefactos y Sistemas')).toBeInTheDocument();
    expect(screen.getByText('propósito y paciencia')).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();

    expect(
      screen.getByText('Kroma Engine — Pipeline de Render Híbrido Canvas 2D y WebGL'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Atelier Notes — Entorno de Escritura y Pensamiento Local-First'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Vectra UI — Sistema de Componentes Táctiles con Microfísica'),
    ).toBeInTheDocument();

    expect(screen.getByText('fast-canvas-recorder')).toBeInTheDocument();
    expect(screen.getByText('minimal-crdt')).toBeInTheDocument();
    expect(screen.getByText('caustic-shader-glsl')).toBeInTheDocument();
    expect(screen.getByText('sqlite-opfs-starter')).toBeInTheDocument();

    const servicesLink = screen.getByRole('link', {
      name: /Consultar servicios y modelos de trabajo/i,
    });
    expect(servicesLink).toHaveAttribute('href', '/servicios');

    const contactLink = screen.getByRole('link', {
      name: /Agendar llamada técnica de 20 min/i,
    });
    expect(contactLink).toHaveAttribute('href', '/contacto');
  });

  it('filters featured projects by category and resets cleanly from empty state', () => {
    render(<EditorialProjectsView data={validViewModel} />);

    const localFirstBtn = screen.getByRole('button', { name: 'Local-First y Datos' });
    fireEvent.click(localFirstBtn);

    expect(localFirstBtn).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByText('Atelier Notes — Entorno de Escritura y Pensamiento Local-First'),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Kroma Engine — Pipeline de Render Híbrido Canvas 2D y WebGL'),
    ).not.toBeInTheDocument();

    const consultingBtn = screen.getByRole('button', { name: 'Consultoría y Encargo' });
    fireEvent.click(consultingBtn);

    expect(screen.getByText('Filtro sin casos destacados públicos')).toBeInTheDocument();
    const resetBtn = screen.getByRole('button', { name: /Ver todos los artefactos/i });
    fireEvent.click(resetBtn);

    expect(
      screen.getByText('Kroma Engine — Pipeline de Render Híbrido Canvas 2D y WebGL'),
    ).toBeInTheDocument();
  });

  it('triggers accessible status feedback in Vectra UI micro-interaction sandbox', () => {
    render(<EditorialProjectsView data={validViewModel} />);

    const elasticBtn = screen.getByRole('button', { name: 'Probar nodo Elastic Spring' });
    fireEvent.click(elasticBtn);

    expect(elasticBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/Elastic Spring: Respuesta elástica/i)).toBeInTheDocument();
  });

  it('uses document.startViewTransition when changing project category filters', () => {
    const startViewTransition = vi.fn((callback: () => void) => {
      callback();
      return {} as ViewTransition;
    });
    const previousDescriptor = Object.getOwnPropertyDescriptor(document, 'startViewTransition');
    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      writable: true,
      value: startViewTransition,
    });

    try {
      render(<EditorialProjectsView data={validViewModel} />);
      fireEvent.click(screen.getByRole('button', { name: 'Sistemas y Gráficos Web' }));

      expect(startViewTransition).toHaveBeenCalledTimes(1);
      expect(
        screen.queryByText('Atelier Notes — Entorno de Escritura y Pensamiento Local-First'),
      ).not.toBeInTheDocument();
    } finally {
      if (previousDescriptor) {
        Object.defineProperty(document, 'startViewTransition', previousDescriptor);
      } else {
        Reflect.deleteProperty(document, 'startViewTransition');
      }
    }
  });

  it('renders ProjectsErrorState with retry button and /contacto fallback', () => {
    const onRetry = vi.fn();
    render(<ProjectsErrorState onRetry={onRetry} />);

    const retryBtn = screen.getByRole('button', { name: /Reintentar carga/i });
    fireEvent.click(retryBtn);
    expect(onRetry).toHaveBeenCalledTimes(1);

    const contactLink = screen.getByRole('link', { name: /Ir a contacto directo/i });
    expect(contactLink).toHaveAttribute('href', '/contacto');
  });
});
