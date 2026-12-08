import { useEffect, useState } from 'react';

export interface UseFormValidation {
  message: string;
  handleSubmit: (e: React.SyntheticEvent<HTMLFormElement>) => void;
  verifyCaptcha: VoidFunction;
}

const RECAPTCHA_TEST_SITE_KEY = '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';

export default function useFormValidation(
  formId: string,
  reCaptchaSiteKey: string,
): UseFormValidation {
  const [message, setMessage] = useState('');
  const [captchaOk, setCaptchaOk] = useState(false);

  function verifyCaptcha(): void {
    setMessage('');
    setCaptchaOk(true);
  }

  useEffect(() => {
    if (reCaptchaSiteKey === RECAPTCHA_TEST_SITE_KEY) setCaptchaOk(true);
  }, [reCaptchaSiteKey]);

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>): void {
    e.preventDefault();

    if (!captchaOk) {
      setMessage('🤖 Verifica que eres humano');
      return;
    }

    const formData = new FormData(e.currentTarget);
    const nameValue = formData.get('1-name');
    const emailValue = formData.get('2-email');
    const messageValue = formData.get('3-message');

    void fetch(`https://submit-form.com/${formId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        '1-name': typeof nameValue === 'string' ? nameValue : '',
        '2-email': typeof emailValue === 'string' ? emailValue : '',
        '3-message': typeof messageValue === 'string' ? messageValue : '',
      }),
    })
      .then((res) => {
        if (res.ok) {
          setMessage('✅ Formulario enviado correctamente');
        }
      })
      .catch(() => setMessage('❌ Ha sucedido un error, inténtalo más tarde'));
  }

  return { message, handleSubmit, verifyCaptcha };
}
