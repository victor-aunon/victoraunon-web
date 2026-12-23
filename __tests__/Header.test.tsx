/**
 * Tests for the refactored Header component.
 * After Scriptora redesign: uses Tailwind classes, no SCSS imports.
 * Must render nav links for "Sobre mí" and "Contáctame".
 * Must render the site name "Víctor Auñón".
 * Must render a profile image.
 */
import { fireEvent, render, screen } from '@testing-library/react';
import Header from 'components/Header/Header';
import { describe, expect, it, vi } from 'vite-plus/test';

// Mock next/image to avoid Next.js image optimization in tests
// Mock next/link
vi.mock('next/link', () => ({
  __esModule: true,
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

// The Header currently imports from 'components/Social' — mock it
vi.mock('components/Social', () => ({
  Social: () => <div data-testid="social-mock" />,
}));

describe('Header — Tailwind-based nav', () => {
  it('renders the site name', () => {
    render(<Header />);
    expect(screen.getByText('Víctor Auñón')).toBeInTheDocument();
  });

  it('renders the profile image with correct alt text', () => {
    render(<Header />);
    const img = screen.getByAltText('Fotografía de Víctor Auñón');
    expect(img).toBeInTheDocument();
  });

  it('renders the "Sobre mí" navigation link', () => {
    render(<Header />);
    const link = screen.getByRole('link', { name: 'Sobre mí' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/sobre-mi');
  });

  it('renders the ES / EN language switcher', () => {
    render(<Header />);
    expect(screen.getByRole('link', { name: 'Cambiar idioma a Español' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByRole('link', { name: 'Cambiar idioma a Inglés' })).toHaveAttribute(
      'href',
      '/en',
    );
  });

  it('renders the "Trabajemos juntos" navigation link', () => {
    render(<Header />);
    const link = screen.getByRole('link', { name: 'Trabajemos juntos' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/contacto');
  });

  it('closes the mobile menu drawer when clicking a navigation link', () => {
    render(<Header />);
    const openMenuButton = screen.getByRole('button', { name: /abrir menú/i });
    fireEvent.click(openMenuButton);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();

    const mobileAboutLink = screen.getAllByRole('link', { name: 'Sobre mí' }).at(-1);
    expect(mobileAboutLink).toBeDefined();
    fireEvent.click(mobileAboutLink!);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
