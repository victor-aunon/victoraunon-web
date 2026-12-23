import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vite-plus/test';
import HeaderNav from 'components/Header/HeaderNav';
import EditorialServicesView from 'src/features/services/ui/EditorialServicesView';
import ServicesErrorState from 'src/features/services/ui/ServicesErrorState';
import { SERVICES_CATALOG_BASE } from 'src/features/services/infrastructure/servicesCatalogData';
import type { ServicesViewModel } from 'src/features/services/domain/servicesTypes';

let mockedPathname = '/services';

vi.mock('next/navigation', () => ({
  usePathname: () => mockedPathname,
}));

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

describe('EditorialServicesView', () => {
  it('renders all 7 editorial sections, highlighted Modality B, and direct contact CTAs', () => {
    render(<EditorialServicesView data={SERVICES_CATALOG_BASE} />);

    expect(screen.getByText(/Oferta de Consultoría/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Para Clientes & Fundadores — Oferta de Consultoría/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Mi disponibilidad/i)).toBeInTheDocument();
    expect(screen.getByText(/< 24h laborables/i)).toBeInTheDocument();
    expect(screen.getByText(/Acompañamiento directo de principio a fin/i)).toBeInTheDocument();

    expect(screen.getByText(/01 \/ Principios Fundacionales/i)).toBeInTheDocument();
    expect(screen.getByText(/02 \/ Tarifas Transparentes/i)).toBeInTheDocument();
    expect(screen.getByText(/Modalidad más demandada/i)).toBeInTheDocument();
    expect(screen.getByText(/Sprint de Arquitectura & Prototipado/i)).toBeInTheDocument();

    expect(screen.getByText(/03 \/ Metodología de Ejecución/i)).toBeInTheDocument();
    expect(screen.getByText(/DURACIÓN: 30 MINUTOS/i)).toBeInTheDocument();
    expect(screen.getByText(/04 \/ Calificación de Interés/i)).toBeInTheDocument();
    expect(screen.getByText(/Encajamos a la perfección si:/i)).toBeInTheDocument();
    expect(screen.getByText(/No soy tu opción ideal si:/i)).toBeInTheDocument();
    expect(screen.getByText(/05 \/ Claridad Operativa/i)).toBeInTheDocument();

    const emailLink = screen.getByRole('link', { name: 'hola@victoraunon.com' });
    expect(emailLink).toHaveAttribute('href', 'mailto:hola@victoraunon.com');

    const bookingLink = screen.getByRole('link', { name: 'Agendar llamada de 20 min' });
    expect(bookingLink).toHaveAttribute('href', '/contacto');

    const modalityCta = screen.getByRole('link', { name: 'Reservar Sprint de Arquitectura' });
    expect(modalityCta).toHaveAttribute('href', '#contacto-directo');
  });

  it('keeps all 5 FAQs collapsed initially and toggles independently with pointer and keyboard', async () => {
    const user = userEvent.setup();
    render(<EditorialServicesView data={SERVICES_CATALOG_BASE} />);

    const firstTrigger = screen.getByRole('button', {
      name: /¿Cómo funciona la forma de pago y la facturación\?/i,
    });
    const secondTrigger = screen.getByRole('button', {
      name: /¿Quién conserva la propiedad intelectual del código y el diseño\?/i,
    });

    expect(firstTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(secondTrigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(firstTrigger);
    expect(firstTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(secondTrigger).toHaveAttribute('aria-expanded', 'false');

    secondTrigger.focus();
    await user.keyboard('{Enter}');
    expect(secondTrigger).toHaveAttribute('aria-expanded', 'true');

    await user.keyboard(' ');
    expect(secondTrigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('falls back to VA initials badge when author portrait fails to load', () => {
    render(<EditorialServicesView data={SERVICES_CATALOG_BASE} />);

    const portrait = screen.getByAltText('Retrato de Víctor Auñón');
    fireEvent.error(portrait);

    expect(screen.getByLabelText('Iniciales de Víctor Auñón')).toHaveTextContent('VA');
  });

  it('synchronizes availability status and disables pulse on completo', () => {
    const fullCatalog: ServicesViewModel = {
      ...SERVICES_CATALOG_BASE,
      availability: {
        ...SERVICES_CATALOG_BASE.availability,
        status: 'completo',
        headline: 'Agenda completa · Lista de espera',
        authorBadgeLabel: 'Agenda completa',
      },
    };
    render(<EditorialServicesView data={fullCatalog} />);

    expect(screen.getByText('Agenda completa · Lista de espera')).toBeInTheDocument();
    expect(screen.getByText('Agenda completa')).toBeInTheDocument();
    expect(screen.queryAllByTestId('availability-pulse')).toHaveLength(0);
  });

  it('renders ServicesErrorState with retry button and /contacto fallback', async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    render(<ServicesErrorState onRetry={onRetry} />);

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Ir a contacto directo/i })).toHaveAttribute(
      'href',
      '/contacto',
    );

    await user.click(screen.getByRole('button', { name: /Reintentar carga/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('highlights Servicios as active in HeaderNav when on /services', () => {
    mockedPathname = '/services';
    render(<HeaderNav variant="desktop" />);

    const servicesLink = screen.getByRole('link', { name: 'Para clientes/Servicios' });
    expect(servicesLink).toHaveAttribute('href', '/servicios');
    expect(servicesLink).toHaveAttribute('aria-current', 'page');
  });
});
