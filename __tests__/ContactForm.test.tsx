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
  default: ({ sitekey }: { sitekey: string; onChange?: () => void }) => (
    <div data-testid="recaptcha-stub" data-sitekey={sitekey} />
  ),
}));

import { ContactForm } from 'components/ContactForm';

describe('ContactForm', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('blocks submission and prompts verification when captcha is not completed', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true } as Response);
    const user = userEvent.setup();

    render(<ContactForm formId="echo" reCaptchaSiteKey="XXXX" />);

    await user.type(screen.getByLabelText('Tu nombre'), 'John Doe');
    await user.type(screen.getByLabelText('Tu email'), 'test@test.com');
    await user.type(screen.getByLabelText('Cuéntame'), 'Hola');
    await user.click(screen.getByTestId('privacy-checkbox'));
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(screen.getByText(/Verifica que eres humano/)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('submits form payload and displays confirmation when captcha is verified', async () => {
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
  });

  it('skips mounting ReCAPTCHA and shows a controlled notice when reCaptchaSiteKey is empty', () => {
    render(<ContactForm formId="echo" reCaptchaSiteKey="" />);

    expect(screen.queryByTestId('recaptcha-stub')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(/reCAPTCHA no configurado/i);
  });
});
