import type { Locale } from 'src/i18n/types';

export interface CookieEntry {
  readonly name: string;
  readonly description: string;
  readonly persistence: string;
  readonly type: string;
  readonly typeSlug: 'Functional' | 'Comments';
}

const cookiesEs: CookieEntry[] = [
  {
    name: 'cookieConsent',
    description:
      'Cookie propia que guarda las preferencias del usuario relativas al consentimiento del uso de cookies',
    persistence: '3 meses',
    type: 'Técnica, propia',
    typeSlug: 'Functional',
  },
  {
    name: 'csrftoken',
    description:
      'Cookie de Disqus para garantizar la seguridad del usuario en el sistema de comentarios. Sólo se guarda al cargar o iniciar sesión en Disqus',
    persistence: '1 año',
    type: 'Comentarios (Disqus), de terceros',
    typeSlug: 'Comments',
  },
  {
    name: 'disqus_unique',
    description:
      'Cookie de Disqus que identifica al usuario en el sistema de comentarios. Sólo se guarda al cargar o iniciar sesión en Disqus',
    persistence: '1 año',
    type: 'Comentarios (Disqus), de terceros',
    typeSlug: 'Comments',
  },
  {
    name: 'disqusauth',
    description:
      'Cookie de Disqus que identifica al usuario en el sistema de comentarios. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '3 meses',
    type: 'Comentarios (Disqus), de terceros',
    typeSlug: 'Comments',
  },
  {
    name: 'disqusauths',
    description:
      'Cookie de Disqus que identifica al usuario en el sistema de comentarios. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '3 meses',
    type: 'Comentarios (Disqus), de terceros',
    typeSlug: 'Comments',
  },
  {
    name: 'sessionid',
    description:
      'Cookie de Disqus que identifica la sesión iniciada por el usuario en el servicio de Disqus. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '3 meses',
    type: 'Comentarios (Disqus), de terceros',
    typeSlug: 'Comments',
  },
  {
    name: '__jid',
    description:
      'Cookie de Disqus que identifica la sesión iniciada por el usuario en el servicio de Disqus. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '30 minutos',
    type: 'Comentarios (Disqus), de terceros',
    typeSlug: 'Comments',
  },
  {
    name: 'intercom-id-*',
    description:
      'Cookie anónima de Intercom que identifica la sesión iniciada por el usuario en el servicio de Disqus. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '9 meses',
    type: 'Comentarios (Disqus), de terceros',
    typeSlug: 'Comments',
  },
  {
    name: 'intercom-session-*',
    description:
      'Cookie de Intercom que identifica la sesión iniciada por el usuario en el servicio de Disqus en un único navegador. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '1 semana',
    type: 'Comentarios (Disqus), de terceros',
    typeSlug: 'Comments',
  },
  {
    name: 'intercom-device-id-*',
    description:
      'Cookie de Intercom que identifica el dispositivo en el que el usuario ha iniciado sesión en el servicio de Disqus. Sólo se guarda al iniciar sesión en Disqus',
    persistence: '9 meses',
    type: 'Comentarios (Disqus), de terceros',
    typeSlug: 'Comments',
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
    name: 'csrftoken',
    description:
      'Disqus cookie used to protect user security in the commenting system. Only stored when loading or signing in to Disqus',
    persistence: '1 year',
    type: 'Comments (Disqus), third-party',
    typeSlug: 'Comments',
  },
  {
    name: 'disqus_unique',
    description:
      'Disqus cookie that identifies the user in the commenting system. Only stored when loading or signing in to Disqus',
    persistence: '1 year',
    type: 'Comments (Disqus), third-party',
    typeSlug: 'Comments',
  },
  {
    name: 'disqusauth',
    description:
      'Disqus cookie that identifies the user in the commenting system. Only stored when signing in to Disqus',
    persistence: '3 months',
    type: 'Comments (Disqus), third-party',
    typeSlug: 'Comments',
  },
  {
    name: 'disqusauths',
    description:
      'Disqus cookie that identifies the user in the commenting system. Only stored when signing in to Disqus',
    persistence: '3 months',
    type: 'Comments (Disqus), third-party',
    typeSlug: 'Comments',
  },
  {
    name: 'sessionid',
    description:
      'Disqus cookie that identifies the active user session in Disqus. Only stored when signing in to Disqus',
    persistence: '3 months',
    type: 'Comments (Disqus), third-party',
    typeSlug: 'Comments',
  },
  {
    name: '__jid',
    description:
      'Disqus cookie that identifies the active user session in Disqus. Only stored when signing in to Disqus',
    persistence: '30 minutes',
    type: 'Comments (Disqus), third-party',
    typeSlug: 'Comments',
  },
  {
    name: 'intercom-id-*',
    description:
      'Anonymous Intercom cookie identifying the user session within Disqus. Only stored when signing in to Disqus',
    persistence: '9 months',
    type: 'Comments (Disqus), third-party',
    typeSlug: 'Comments',
  },
  {
    name: 'intercom-session-*',
    description:
      'Intercom cookie identifying the user session within Disqus on a single browser. Only stored when signing in to Disqus',
    persistence: '1 week',
    type: 'Comments (Disqus), third-party',
    typeSlug: 'Comments',
  },
  {
    name: 'intercom-device-id-*',
    description:
      'Intercom cookie identifying the device where the user signed in to Disqus. Only stored when signing in to Disqus',
    persistence: '9 months',
    type: 'Comments (Disqus), third-party',
    typeSlug: 'Comments',
  },
];

export function getCookiesForLocale(locale: Locale): readonly CookieEntry[] {
  return locale === 'en' ? cookiesEn : cookiesEs;
}

export default cookiesEs;
