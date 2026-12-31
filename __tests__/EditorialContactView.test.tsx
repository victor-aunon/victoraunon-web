import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import ContactErrorState from 'src/features/contact/ui/ContactErrorState';
import ContactLoadingSkeleton from 'src/features/contact/ui/ContactLoadingSkeleton';
import EditorialContactView from 'src/features/contact/ui/EditorialContactView';
import { I18nProvider } from 'src/i18n/I18nProvider';
import { enDictionary } from 'src/i18n/dictionaries/en';
import { esDictionary } from 'src/i18n/dictionaries/es';

function renderContactView(bookingUrl = '', whatsappNumber = '') {
  return render(
    <I18nProvider locale="es" dictionary={esDictionary}>
      <EditorialContactView
        copy={esDictionary.contactPage}
        bookingUrl={bookingUrl}
        whatsappNumber={whatsappNumber}
      />
    </I18nProvider>,
  );
}

describe('EditorialContactView', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders hero, channel aside, and interactive topic pills', () => {
    renderContactView('https://cal.com/victoraunon/diagnostico', '34600000000');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      esDictionary.contactPage.title,
    );
    expect(screen.getByText(esDictionary.contactPage.eyebrow)).toBeInTheDocument();
    expect(screen.getByText(esDictionary.contactPage.asideTitle)).toBeInTheDocument();

    const emailLink = screen.getByRole('link', { name: /hola@victoraunon\.com/i });
    expect(emailLink).toHaveAttribute('href', 'mailto:hola@victoraunon.com');

    const whatsappLink = screen.getByRole('link', {
      name: new RegExp(esDictionary.contactPage.whatsappLabel, 'i'),
    });
    expect(whatsappLink).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/34600000000?text='),
    );

    const bookingLink = screen.getByRole('link', {
      name: esDictionary.contactPage.bookingCtaLabel,
    });
    expect(bookingLink).toHaveAttribute('href', 'https://cal.com/victoraunon/diagnostico');

    const architectureBtn = screen.getByRole('button', {
      name: esDictionary.contactPage.topics.architecture,
    });
    const consultingBtn = screen.getByRole('button', {
      name: esDictionary.contactPage.topics.consulting,
    });
    expect(architectureBtn).toHaveAttribute('aria-pressed', 'true');
    expect(consultingBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(consultingBtn);
    expect(consultingBtn).toHaveAttribute('aria-pressed', 'true');
    expect(architectureBtn).toHaveAttribute('aria-pressed', 'false');
  });

  it('omits booking CTA and WhatsApp link when not configured', () => {
    renderContactView('', '');
    expect(
      screen.queryByRole('link', { name: esDictionary.contactPage.bookingCtaLabel }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('link', {
        name: new RegExp(esDictionary.contactPage.whatsappLabel, 'i'),
      }),
    ).not.toBeInTheDocument();
  });

  it('blocks fetch and renders field validation errors when form is invalid', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    renderContactView();

    fireEvent.click(screen.getByRole('button', { name: esDictionary.contactPage.submit }));

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(screen.getByText(esDictionary.contactPage.validationErrors.name)).toBeInTheDocument();
    expect(screen.getByText(esDictionary.contactPage.validationErrors.email)).toBeInTheDocument();
    expect(screen.getByText(esDictionary.contactPage.validationErrors.message)).toBeInTheDocument();
    expect(screen.getByText(esDictionary.contactPage.validationErrors.privacy)).toBeInTheDocument();
    expect(screen.getByLabelText(esDictionary.contactPage.nameLabel)).toHaveAttribute(
      'aria-invalid',
      'true',
    );
  });

  it('submits valid inquiry to POST /api/contact and shows role="status" confirmation', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify({ status: 'sent' }), { status: 200 }));

    renderContactView();

    fireEvent.click(screen.getByRole('button', { name: esDictionary.contactPage.topics.product }));
    fireEvent.change(screen.getByLabelText(esDictionary.contactPage.nameLabel), {
      target: { value: 'Ada Lovelace' },
    });
    fireEvent.change(screen.getByLabelText(esDictionary.contactPage.emailLabel), {
      target: { value: 'ada@analytical.engine' },
    });
    fireEvent.change(screen.getByLabelText(esDictionary.contactPage.messageLabel), {
      target: { value: 'Necesitamos revisar la arquitectura de nuestro frontend.' },
    });
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: esDictionary.contactPage.submit }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    expect(screen.getByText(esDictionary.contactPage.successTitle)).toBeInTheDocument();
    expect(screen.getByText(esDictionary.contactPage.successMessage)).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    const [url, init] = fetchSpy.mock.calls[0] ?? [];
    expect(url).toBe('/api/contact');
    expect(init?.method).toBe('POST');
    const rawBody = typeof init?.body === 'string' ? init.body : '{}';
    const parsedBody = JSON.parse(rawBody) as Record<string, unknown>;
    expect(parsedBody.name).toBe('Ada Lovelace');
    expect(parsedBody.email).toBe('ada@analytical.engine');
    expect(parsedBody.topic).toBe('product');
    expect(parsedBody.privacyAccepted).toBe(true);
    expect(parsedBody.locale).toBe('es');
    expect(typeof parsedBody.startedAt).toBe('number');

    fireEvent.click(screen.getByRole('button', { name: esDictionary.contactPage.sendAnother }));
    expect(screen.getByLabelText(esDictionary.contactPage.nameLabel)).toHaveValue('');
  });

  it('shows role="alert" error when server responds with 502', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ code: 'PROVIDER_ERROR' }), { status: 502 }),
    );

    renderContactView();

    fireEvent.change(screen.getByLabelText(esDictionary.contactPage.nameLabel), {
      target: { value: 'Grace Hopper' },
    });
    fireEvent.change(screen.getByLabelText(esDictionary.contactPage.emailLabel), {
      target: { value: 'grace@compiler.dev' },
    });
    fireEvent.change(screen.getByLabelText(esDictionary.contactPage.messageLabel), {
      target: { value: 'Consulta sobre auditoría de rendimiento y arquitectura.' },
    });
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: esDictionary.contactPage.submit }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(esDictionary.contactPage.errorMessage);
    });
  });

  it('renders localized ContactErrorState and ContactLoadingSkeleton', () => {
    const onRetry = vi.fn();
    render(
      <I18nProvider locale="en" dictionary={enDictionary}>
        <ContactErrorState onRetry={onRetry} />
        <ContactLoadingSkeleton />
      </I18nProvider>,
    );

    expect(screen.getByRole('alert')).toHaveTextContent(enDictionary.contactPage.errorTitle);
    fireEvent.click(screen.getByRole('button', { name: enDictionary.contactPage.errorRetry }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(document.querySelector('[aria-busy="true"]')).toBeInTheDocument();
  });
});
