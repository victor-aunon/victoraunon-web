import { useState } from 'react';

export interface UseFormValidation {
  message: string;
  handleSubmit: (e: React.SyntheticEvent<HTMLFormElement>) => void;
  verifyCaptcha: (token: string | null) => void;
}

const ERROR_MESSAGE = '❌ Ha sucedido un error, inténtalo más tarde';

function extractFormPayload(form: HTMLFormElement): Record<string, string> {
  const formData = new FormData(form);
  const nameValue = formData.get('1-name');
  const emailValue = formData.get('2-email');
  const messageValue = formData.get('3-message');

  return {
    '1-name': typeof nameValue === 'string' ? nameValue : '',
    '2-email': typeof emailValue === 'string' ? emailValue : '',
    '3-message': typeof messageValue === 'string' ? messageValue : '',
  };
}

export default function useFormValidation(formId: string): UseFormValidation {
  const [message, setMessage] = useState('');
  const [captchaOk, setCaptchaOk] = useState(false);

  function verifyCaptcha(token: string | null): void {
    setMessage('');
    setCaptchaOk(Boolean(token));
  }

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>): void {
    e.preventDefault();

    if (!captchaOk) {
      setMessage('🤖 Verifica que eres humano');
      return;
    }

    if (!formId) {
      setMessage(ERROR_MESSAGE);
      return;
    }

    void fetch(`https://submit-form.com/${formId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(extractFormPayload(e.currentTarget)),
    })
      .then((res) => {
        setMessage(res.ok ? '✅ Formulario enviado correctamente' : ERROR_MESSAGE);
      })
      .catch(() => setMessage(ERROR_MESSAGE));
  }

  return { message, handleSubmit, verifyCaptcha };
}
