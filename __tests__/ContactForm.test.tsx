import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vite-plus/test';

vi.mock('next/link', () => ({
  __esModule: true,
  default: ({
    href,
    children,
    className,
    target,
  }: {
    href: string;
    children: React.ReactNode;
    className?: string;
    target?: string;
  }) => (
    <a href={href} className={className} target={target}>
      {children}
    </a>
  ),
}));

vi.mock('react-google-recaptcha', () => ({
  __esModule: true,
  default: ({
    sitekey,
    onChange,
  }: {
    sitekey: string;
    onChange?: (token: string | null) => void;
  }) => (
    <div>
      <button
        type="button"
        data-testid="recaptcha-stub"
        data-sitekey={sitekey}
        onClick={() => onChange?.('verified-token')}
      >
        Complete captcha
      </button>
      <button type="button" data-testid="recaptcha-expire" onClick={() => onChange?.(null)}>
        Expire captcha
      </button>
    </div>
  ),
}));

import { ContactForm } from 'components/ContactForm';

describe('ContactForm', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('blocks submission even with Google test sitekey until the user completes the captcha', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true } as Response);
    const user = userEvent.setup();

    render(
      <ContactForm formId="echo" reCaptchaSiteKey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI" />,
    );

    await user.type(screen.getByLabelText('Tu nombre'), 'John Doe');
    await user.type(screen.getByLabelText('Tu email'), 'test@test.com');
    await user.type(screen.getByLabelText('Cuéntame'), 'Hola');
    await user.click(screen.getByTestId('privacy-checkbox'));
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(screen.getByText(/Verifica que eres humano/)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('submits form payload after completing captcha and re-blocks if captcha expires', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true } as Response);
    const user = userEvent.setup();

    render(<ContactForm formId="echo" reCaptchaSiteKey="site-key-123" />);

    await user.type(screen.getByLabelText('Tu nombre'), 'John Doe');
    await user.type(screen.getByLabelText('Tu email'), 'test@test.com');
    await user.type(screen.getByLabelText('Cuéntame'), 'Hola');
    await user.click(screen.getByTestId('privacy-checkbox'));
    await user.click(screen.getByTestId('recaptcha-stub'));
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    await waitFor(() => {
      expect(screen.getByText(/Formulario enviado correctamente/)).toBeInTheDocument();
    });

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://submit-form.com/echo',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          '1-name': 'John Doe',
          '2-email': 'test@test.com',
          '3-message': 'Hola',
        }),
      }),
    );

    await user.click(screen.getByTestId('recaptcha-expire'));
    await user.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(screen.getByText(/Verifica que eres humano/)).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('displays error message when endpoint responds with non-OK HTTP status', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false, status: 404 } as Response);
    const user = userEvent.setup();

    render(<ContactForm formId="invalid-id" reCaptchaSiteKey="site-key-123" />);

    await user.type(screen.getByLabelText('Tu nombre'), 'John Doe');
    await user.type(screen.getByLabelText('Tu email'), 'test@test.com');
    await user.type(screen.getByLabelText('Cuéntame'), 'Hola');
    await user.click(screen.getByTestId('privacy-checkbox'));
    await user.click(screen.getByTestId('recaptcha-stub'));
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    await waitFor(() => {
      expect(screen.getByText(/Ha sucedido un error, inténtalo más tarde/)).toBeInTheDocument();
    });
  });

  it('skips mounting ReCAPTCHA and shows a controlled notice when reCaptchaSiteKey is empty', () => {
    render(<ContactForm formId="echo" reCaptchaSiteKey="" />);

    expect(screen.queryByTestId('recaptcha-stub')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(/reCAPTCHA no configurado/i);
  });
});
