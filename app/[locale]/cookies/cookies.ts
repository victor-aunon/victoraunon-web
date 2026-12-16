import type { Locale } from 'src/i18n/types';

export interface CookieEntry {
  readonly name: string;
  readonly description: string;
  readonly persistence: string;
  readonly type: string;
  readonly typeSlug: string;
}

const cookiesEs: CookieEntry[] = [
  {
    name: 'cookieConsent',
    description:
      'Cookie propia que guarda las preferencias del usuario relativas al consentimiento del uso de cookies',
    persistence: '3 meses',
    type: 'Técnica, del dominio',
    typeSlug: 'Functional',
  },
  {
    name: '_GRECAPTCHA',
    description:
      'Cookie de Google reCAPTCHA para proteger el formulario de contacto frente a envíos automatizados y spam. Sólo se carga al visitar la página de contacto',
    persistence: '6 meses',
    type: 'Técnica, de terceros',
    typeSlug: 'Functional',
  },
  {
    name: '_ga',
    description:
      'Cookie de Google para medir el uso que hace el usuario al navegar por el sitio. Registra eventos como las páginas visitadas dentro del dominio',
    persistence: '2 años',
    type: 'Análisis, de terceros',
    typeSlug: 'Analytics',
  },
  {
    name: '_ga_*',
    description:
      'Cookie de Google para medir el uso que hace el usuario al navegar por el sitio. Registra eventos como las páginas visitadas dentro del dominio',
    persistence: '2 años',
    type: 'Análisis, de terceros',
    typeSlug: 'Analytics',
  },
  {
    name: 'csrftoken',
    description:
      'Cookie de Disqus para garantizar la seguridad del usuario en el sistema de comentarios. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '1 año',
    type: 'Técnica, de terceros',
    typeSlug: 'Functional',
  },
  {
    name: 'disqus_unique',
    description:
      'Cookie de Disqus que identifica al usuario en el sistema de comentarios. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '1 año',
    type: 'Técnica, de terceros',
    typeSlug: 'Functional',
  },
  {
    name: 'disqusauth',
    description:
      'Cookie de Disqus que identifica al usuario en el sistema de comentarios. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '3 meses',
    type: 'Técnica, de terceros',
    typeSlug: 'Functional',
  },
  {
    name: 'disqusauths',
    description:
      'Cookie de Disqus que identifica al usuario en el sistema de comentarios. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '3 meses',
    type: 'Técnica, de terceros',
    typeSlug: 'Functional',
  },
  {
    name: 'sessionid',
    description:
      'Cookie de Disqus que identifica la sesión iniciada por el usuario en el servicio de Disqus. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '3 meses',
    type: 'Técnica, de terceros',
    typeSlug: 'Functional',
  },
  {
    name: '__jid',
    description:
      'Cookie de Disqus que identifica la sesión iniciada por el usuario en el servicio de Disqus. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '30 minutos',
    type: 'Técnica, de terceros',
    typeSlug: 'Functional',
  },
  {
    name: 'intercom-id-*',
    description:
      'Cookie anónima de Intercom que identifica la sesión iniciada por el usuario en el servicio de Disqus. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '9 meses',
    type: 'Técnica, de terceros',
    typeSlug: 'Functional',
  },
  {
    name: 'intercom-session-*',
    description:
      'Cookie de Intercom que identifica la sesión iniciada por el usuario en el servicio de Disqus en un único navegador. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '1 semana',
    type: 'Técnica, de terceros',
    typeSlug: 'Functional',
  },
  {
    name: 'intercom-device-id-*',
    description:
      'Cookie de Intercom que identifica el dispositivo en el que el usuario ha iniciado sesión en el servicio de Disqus. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '9 meses',
    type: 'Técnica, de terceros',
    typeSlug: 'Functional',
  },
];

const cookiesEn: CookieEntry[] = [
  {
    name: 'cookieConsent',
    description: 'First-party cookie that stores the user cookie consent preferences',
    persistence: '3 months',
    type: 'Technical, first-party',
    typeSlug: 'Functional',
  },
  {
    name: '_GRECAPTCHA',
    description:
      'Google reCAPTCHA cookie used to protect the contact form against automated abuse and spam. Only loaded when visiting the contact page',
    persistence: '6 months',
    type: 'Technical, third-party',
    typeSlug: 'Functional',
  },
  {
    name: '_ga',
    description:
      'Google cookie used to measure how users browse the site. Records events such as pages visited within the domain',
    persistence: '2 years',
    type: 'Analytics, third-party',
    typeSlug: 'Analytics',
  },
  {
    name: '_ga_*',
    description:
      'Google cookie used to measure how users browse the site. Records events such as pages visited within the domain',
    persistence: '2 years',
    type: 'Analytics, third-party',
    typeSlug: 'Analytics',
  },
  {
    name: 'csrftoken',
    description:
      'Disqus cookie used to protect user security in the commenting system. Only stored when signing in to Disqus',
    persistence: '1 year',
    type: 'Technical, third-party',
    typeSlug: 'Functional',
  },
  {
    name: 'disqus_unique',
    description:
      'Disqus cookie that identifies the user in the commenting system. Only stored when signing in to Disqus',
    persistence: '1 year',
    type: 'Technical, third-party',
    typeSlug: 'Functional',
  },
  {
    name: 'disqusauth',
    description:
      'Disqus cookie that identifies the user in the commenting system. Only stored when signing in to Disqus',
    persistence: '3 months',
    type: 'Technical, third-party',
    typeSlug: 'Functional',
  },
  {
    name: 'disqusauths',
    description:
      'Disqus cookie that identifies the user in the commenting system. Only stored when signing in to Disqus',
    persistence: '3 months',
    type: 'Technical, third-party',
    typeSlug: 'Functional',
  },
  {
    name: 'sessionid',
    description:
      'Disqus cookie that identifies the active user session in Disqus. Only stored when signing in to Disqus',
    persistence: '3 months',
    type: 'Technical, third-party',
    typeSlug: 'Functional',
  },
  {
    name: '__jid',
    description:
      'Disqus cookie that identifies the active user session in Disqus. Only stored when signing in to Disqus',
    persistence: '30 minutes',
    type: 'Technical, third-party',
    typeSlug: 'Functional',
  },
  {
    name: 'intercom-id-*',
    description:
      'Anonymous Intercom cookie identifying the user session within Disqus. Only stored when signing in to Disqus',
    persistence: '9 months',
    type: 'Technical, third-party',
    typeSlug: 'Functional',
  },
  {
    name: 'intercom-session-*',
    description:
      'Intercom cookie identifying the user session within Disqus on a single browser. Only stored when signing in to Disqus',
    persistence: '1 week',
    type: 'Technical, third-party',
    typeSlug: 'Functional',
  },
  {
    name: 'intercom-device-id-*',
    description:
      'Intercom cookie identifying the device where the user signed in to Disqus. Only stored when signing in to Disqus',
    persistence: '9 months',
    type: 'Technical, third-party',
    typeSlug: 'Functional',
  },
];

export function getCookiesForLocale(locale: Locale): readonly CookieEntry[] {
  return locale === 'en' ? cookiesEn : cookiesEs;
}

export default cookiesEs;
