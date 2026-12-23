import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vite-plus/test';
import { ABOUT_PROFILE_DATA } from 'src/features/about/infrastructure/aboutProfileData';
import AboutErrorState from 'src/features/about/ui/AboutErrorState';
import EditorialAboutView from 'src/features/about/ui/EditorialAboutView';

const mockUsePathname = vi.fn<() => string>();

vi.mock('next/navigation', () => ({
  usePathname: () => mockUsePathname(),
}));

import HeaderNav from 'components/Header/HeaderNav';

describe('EditorialAboutView', () => {
  it('renders all five Atelier Digital sections with verified LinkedIn milestones', () => {
    render(<EditorialAboutView data={ABOUT_PROFILE_DATA} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /De la simulación de motores al software web/i,
    );
    expect(screen.getByText('El Manifiesto del Taller')).toBeInTheDocument();
    expect(screen.getByText('Trayectoria & Hitos de Ingeniería')).toBeInTheDocument();
    expect(screen.getByText('Caja de Herramientas & Materiales')).toBeInTheDocument();

    expect(screen.getByText(/Sngular — Senior FullStack Developer/i)).toBeInTheDocument();
    expect(screen.getByText(/Sincrolab — Full Stack Web Developer/i)).toBeInTheDocument();
    expect(screen.getByText(/Desarrollador Web Independiente/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /Universitat Politècnica de València \(UPV\)/i,
      }),
    ).toBeInTheDocument();
  });

  it('uses the repository portrait and falls back cleanly on image error', () => {
    render(<EditorialAboutView data={ABOUT_PROFILE_DATA} />);

    const portraitImg = screen.getByAltText('Retrato de Víctor Auñón');
    expect(portraitImg).toHaveAttribute('src', '/images/aboutme/recorte_cuadrado_lavanda.jpg');

    fireEvent.error(portraitImg);
    expect(screen.getByRole('img', { name: 'Retrato de Víctor Auñón' })).toBeInTheDocument();
    expect(screen.getByText('VA')).toBeInTheDocument();
  });

  it('exposes validated links to /services, GitHub, and LinkedIn', () => {
    render(<EditorialAboutView data={ABOUT_PROFILE_DATA} />);

    const servicesLink = screen.getByRole('link', { name: /Ver servicios y cómo trabajo/i });
    expect(servicesLink).toHaveAttribute('href', '/servicios');

    const githubLink = screen.getByRole('link', { name: /Explorar repositorios en GitHub/i });
    expect(githubLink).toHaveAttribute('href', 'https://github.com/victor-aunon');
    expect(githubLink).toHaveAttribute('target', '_blank');
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');

    const linkedinLink = screen.getByRole('link', { name: /Ver perfil en LinkedIn/i });
    expect(linkedinLink).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/angelaunon/?locale=es-ES',
    );
  });

  it('renders controlled error state with retry and /contacto fallback', () => {
    const onRetry = vi.fn();
    render(<AboutErrorState onRetry={onRetry} />);

    expect(screen.getByRole('alert')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('link', { name: 'Ir a contacto' })).toHaveAttribute(
      'href',
      '/contacto',
    );
  });

  it('marks Sobre mí active in HeaderNav on both /sobre-mi and /about', () => {
    mockUsePathname.mockReturnValue('/sobre-mi');
    const { rerender } = render(<HeaderNav variant="desktop" />);
    expect(screen.getByRole('link', { name: 'Sobre mí' })).toHaveAttribute('aria-current', 'page');

    mockUsePathname.mockReturnValue('/about');
    rerender(<HeaderNav variant="desktop" />);
    expect(screen.getByRole('link', { name: 'Sobre mí' })).toHaveAttribute('aria-current', 'page');
  });
});
