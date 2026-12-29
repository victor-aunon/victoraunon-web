'use client';

import { siteConfig } from 'app/commonMetadata';
import { CookiesTable } from 'components/Cookies';
import LegalDocumentShell from 'components/Legal/LegalDocumentShell';
import useCookieConsent from 'hooks/useCookieConsent';
import { useI18n } from 'src/i18n/I18nProvider';

import type { JSX } from 'react';

const REVOKE_BTN_CLASS =
  'atelier-pressable mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-surface-container-high border border-outline-variant/50 text-primary hover:bg-surface-bright hover:border-primary/40 font-mono text-xs tracking-wide transition-colors cursor-pointer';

export default function Cookies(): JSX.Element {
  const { name } = siteConfig;
  const { locale } = useI18n();
  const { denyConsent } = useCookieConsent();

  if (locale === 'en') {
    return (
      <LegalDocumentShell
        eyebrow="Transparency · Cookies"
        referenceCode="POLICY N° 03"
        title="Cookies Policy"
        subtitle="Clear information about the technical and third-party comment cookies (Disqus) used on this website, our cookieless Umami analytics, and how to manage your consent."
      >
        <p>
          On <strong>{name}</strong> we use cookies or other files with similar functionality
          (hereinafter, &ldquo;cookies&rdquo;) to understand how you use our services and improve
          them. <strong>{name}</strong> is responsible for these cookies and for processing the data
          obtained through them, whether first-party or third-party, deciding on the purpose,
          content, and use of the collected information.
        </p>
        <p>
          The purpose of this policy is to inform you clearly and in detail about what a cookie is,
          what it is used for, what types of cookies we use, and how you can configure or disable
          them.
        </p>
        <p>
          A cookie is a small text file stored in your browser when you visit our website that
          records information about your browsing session. Some cookies are essential for the proper
          functioning of websites — such as technical or user-interface customization cookies —
          whereas others, like analytics or behavioral advertising cookies, require us to inform you
          and obtain your consent before using them.
        </p>
        <p>
          Below, so that you can give fully informed consent, we explain what each category of
          cookie consists of and its purpose:
        </p>
        <ul>
          <li>
            <p>
              <strong>Technical cookies</strong> allow users to browse a website, platform, or
              application and use its different options or services — including site management and
              operation, identifying sessions, accessing restricted areas, or managing security. The
              website cannot function properly without these cookies, so they are considered
              essential and do not require your consent.
            </p>
          </li>
          <li>
            <p>
              <strong>Preference or customization cookies</strong> allow the website to remember
              information that changes the way the site behaves or looks so that users access the
              service with specific features (such as language, search result counts, or region).
              When the user explicitly chooses these features, they are considered a requested
              service and do not require prior consent.
            </p>
          </li>
          <li>
            <p>
              <strong>Analytics or measurement cookies</strong> help us understand how visitors
              interact with the website and perform statistical analysis of how users use our
              services. The information collected is used to measure site activity and introduce
              improvements to the products and services offered.
            </p>
          </li>
          <li>
            <p>
              <strong>Marketing or behavioral advertising cookies</strong> store information about
              user behavior obtained through continuous observation of browsing habits, enabling the
              creation of a specific profile to display relevant advertisements.
            </p>
          </li>
        </ul>

        <h2>Cookie Declaration</h2>
        <p>
          <strong>{name}</strong> uses a first-party technical cookie to remember your consent
          choice and, only if you opt in, third-party cookies from <strong>Disqus</strong> to load
          blog comments. We do <strong>not</strong> use analytics or advertising cookies: aggregate
          traffic and client-side error metrics are collected via self-hosted <strong>Umami</strong>{' '}
          without cookies or personal data storage.
        </p>
        <CookiesTable />
        <p>
          For third-party comment cookies (Disqus) we require your consent, which you can provide
          via the cookie banner or directly in the comments section of any article.
        </p>

        <h2>Cookieless Services &amp; External Platforms</h2>
        <p>For full transparency regarding the technical stack used on this website:</p>
        <ul>
          <li>
            <p>
              <strong>Umami (self-hosted)</strong>: collects aggregate traffic and error metrics
              without setting cookies or storing personal identifiers in your browser.
            </p>
          </li>
          <li>
            <p>
              <strong>Resend, NocoDB, n8n, and WAHA</strong>: operate strictly on the server side
              for email delivery, newsletter management, internal CRM records, workflow automation,
              and WhatsApp messaging handling; they do <strong>not</strong> set any cookies in your
              browser when browsing this website.
            </p>
          </li>
          <li>
            <p>
              <strong>Cal.com and WhatsApp (external links)</strong>: booking calls via{' '}
              <strong>Cal.com</strong> or initiating a chat via <strong>WhatsApp</strong> opens an
              external platform outside this domain. This website does not set cookies for those
              services; once you navigate to them, their own cookie and privacy policies apply.
            </p>
          </li>
        </ul>

        <p>
          If you disable cookies, you will still be able to access the website, though browsing may
          not be optimal and some services might not work properly.
        </p>
        <p>
          If in the future <strong>{name}</strong> uses cookie types other than those listed in this
          Cookies Policy to provide new services or comply with new legal requirements, we will
          notify you.
        </p>

        <h2>Browser Configuration</h2>
        <p>
          You can allow, block, or delete cookies installed on your device through your browser
          settings. The following links provide instructions on how to configure or disable cookies
          in the main browsers:
        </p>
        <ul>
          <li>
            <a
              href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop"
              target="_blank"
              rel="noreferrer noopener nofollow"
            >
              Firefox: Settings &gt; Privacy &amp; Security &gt; Cookies and Site Data
            </a>
          </li>
          <li>
            <a
              href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
              target="_blank"
              rel="noreferrer noopener nofollow"
            >
              Microsoft Edge: Settings and more &gt; Settings &gt; Privacy, search, and services
            </a>
          </li>
          <li>
            <a
              href="https://support.google.com/accounts/answer/61416?hl=en"
              target="_blank"
              rel="noreferrer noopener nofollow"
            >
              Google Chrome: Settings &gt; Privacy and security &gt; Cookies and other site data
            </a>
          </li>
          <li>
            <a
              href="https://support.apple.com/en-us/guide/safari/sfri11471/mac"
              target="_blank"
              rel="noreferrer noopener nofollow"
            >
              Safari: Safari &gt; Settings &gt; Privacy
            </a>
          </li>
          <li>
            <a
              href="https://support.google.com/chrome/answer/95647?co=GENIE.Platform%3DAndroid&hl=en"
              target="_blank"
              rel="noreferrer noopener nofollow"
            >
              Chrome for Android: Settings &gt; Site settings &gt; Cookies
            </a>
          </li>
          <li>
            <a
              href="https://support.apple.com/en-us/HT201265"
              target="_blank"
              rel="noreferrer noopener nofollow"
            >
              Safari for iOS: Settings &gt; Safari &gt; Advanced &gt; Website Data
            </a>
          </li>
        </ul>

        <h2>Manage Preferences</h2>
        <p>
          You can manage or revoke your cookie preferences on this website by clicking the button
          below:
        </p>
        <button type="button" className={REVOKE_BTN_CLASS} onClick={denyConsent}>
          Revoke consent
        </button>
      </LegalDocumentShell>
    );
  }

  return (
    <LegalDocumentShell
      eyebrow="Transparencia · Cookies"
      referenceCode="POLÍTICA N° 03"
      title="Política de cookies"
      subtitle="Información detallada sobre las cookies técnicas y de comentarios de terceros (Disqus) utilizadas en este sitio, nuestra analítica sin cookies con Umami y cómo gestionar tu consentimiento."
    >
      <p>
        En <strong>{name}</strong> utilizamos las cookies u otros archivos de funcionalidad similar
        (en adelante, “cookies”) para saber cómo utilizas nuestros servicios y poder mejorarlos.{' '}
        <strong>{name}</strong> es responsable de las cookies y del tratamiento de los datos
        obtenidos a través de estas, ya sean propias o de terceros, decidiendo sobre la finalidad,
        contenido y uso del tratamiento de la información recabada.
      </p>
      <p>
        El objetivo de esta política es informarle de manera clara y detallada de qué es una cookie,
        cuál es su finalidad, qué tipo de cookies utilizamos y cómo configurarlas o en su caso
        deshabilitarlas.
      </p>
      <p>
        Una cookie es un pequeño archivo de texto que se almacena en su navegador cuando visita
        nuestra página web y que guarda información sobre la navegación que realiza. Algunas cookies
        resultan esenciales para el buen funcionamiento de las páginas web, como es el caso de las
        cookies técnicas o de personalización de la interfaz de usuario, aunque otras, como las
        cookies de análisis o las de publicidad comportamental, requieren que le informemos y
        recabar su consentimiento para ser utilizadas por nuestra parte.
      </p>
      <p>
        A continuación, y con el objetivo de que pueda prestar un consentimiento plenamente
        informado, le detallamos la información de en qué consiste y cuál es la finalidad de cada
        tipo de cookie.
      </p>
      <ul>
        <li>
          <p>
            Las <strong>Cookies técnicas</strong> son aquellas que permiten al usuario la navegación
            a través de una página web, plataforma o aplicación y la utilización de las diferentes
            opciones o servicios que en ella existan, incluyendo la gestión y operativa de la página
            web y habilitar sus funciones y servicios, como, por ejemplo, identificar la sesión,
            acceder a partes de acceso restringido, recordar los elementos que integran un pedido,
            realizar el proceso de compra de un pedido, gestionar el pago, … La página web no puede
            funcionar adecuadamente sin estas cookies por lo que se consideran necesarias y no
            requieren su consentimiento.
          </p>
        </li>
        <li>
          <p>
            Las <strong>Cookies de preferencias o personalización</strong> permiten a la página web
            recordar información que cambia la forma en que la página se comporta o el aspecto que
            tiene de modo que el usuario acceda al servicio con determinadas características que
            pueden diferenciar sus opciones de uso del sitio web a las de otros usuarios, como, por
            ejemplo, el idioma, el número de resultados a mostrar cuando el usuario realiza una
            búsqueda o la región en la que el usuario se encuentra. Si es el propio usuario quien
            elige esas características, por ejemplo, marcando la bandera del idioma, se considera un
            servicio expresamente solicitado siempre y cuando las cookies obedezcan exclusivamente a
            la finalidad seleccionada de personalización. Como en el caso anterior, estas cookies no
            requieren su consentimiento.
          </p>
        </li>
        <li>
          <p>
            Las <strong>Cookies de análisis o medición</strong> son aquellas que permiten comprender
            cómo interactúan los visitantes con las páginas web y así realizar el análisis
            estadístico del uso que hacen los usuarios de la web de los servicios prestados. La
            información recogida se utiliza en la medición de la actividad de los sitios web o
            aplicación con el fin de introducir mejoras en los productos y servicios ofrecidos por
            el responsable.
          </p>
        </li>
        <li>
          <p>
            Las <strong>Cookies de márketing o publicidad comportamental</strong> almacenan
            información del comportamiento de los usuarios obtenida a través de la observación
            continuada de sus hábitos de navegación, lo que permite desarrollar un perfil específico
            para mostrar anuncios relevantes y atractivos para el usuario individual, y por lo
            tanto, más valiosos para los terceros anunciantes.
          </p>
        </li>
      </ul>

      <h2>Declaración de cookies</h2>
      <p>
        <strong>{name}</strong> utiliza únicamente una cookie técnica propia para recordar tus
        preferencias de consentimiento y, solo si lo aceptas, cookies de terceros de{' '}
        <strong>Disqus</strong> para cargar los comentarios en los artículos del blog. Este sitio{' '}
        <strong>no utiliza cookies de análisis ni publicitarias</strong>: la medición agregada de
        tráfico y errores de navegador se realiza mediante <strong>Umami autoalojado</strong> en
        servidor propio, sin cookies ni almacenamiento de datos personales.
      </p>
      <CookiesTable />
      <p>
        Para las cookies de comentarios de terceros (Disqus) necesitamos tu consentimiento, que
        puedes otorgar desde el aviso inicial de cookies o directamente en el bloque de comentarios
        de cualquier artículo.
      </p>

      <h2>Servicios sin cookies y plataformas externas</h2>
      <p>Para total transparencia sobre las herramientas tecnológicas utilizadas en esta web:</p>
      <ul>
        <li>
          <p>
            <strong>Umami (autoalojado)</strong>: mide el tráfico y errores de forma agregada sin
            instalar cookies ni almacenar identificadores personales en tu navegador.
          </p>
        </li>
        <li>
          <p>
            <strong>Resend, NocoDB, n8n y WAHA</strong>: operan exclusivamente en servidor (backend)
            para el envío de correos, gestión de newsletter, base de datos interna, automatización
            de flujos y gestión de mensajería de WhatsApp;{' '}
            <strong>no instalan ninguna cookie</strong> en tu navegador mientras navegas por este
            sitio.
          </p>
        </li>
        <li>
          <p>
            <strong>Cal.com y WhatsApp (enlaces externos)</strong>: reservar una reunión mediante{' '}
            <strong>Cal.com</strong> o iniciar una conversación por <strong>WhatsApp</strong> te
            redirige a plataformas externas fuera de este dominio. Esta web no instala cookies de
            dichos servicios; al acceder a ellos aplican sus propias políticas de cookies y
            privacidad.
          </p>
        </li>
      </ul>

      <p>
        Si desactiva las cookies, podrá seguir accediendo a la web pero puede que la navegación por
        esta no sea óptima y alguno de los servicios ofrecidos no funcionen correctamente.
      </p>
      <p>
        Si en un futuro <strong>{name}</strong> llegara a utilizar tipos de cookies diferentes a las
        contempladas en esta Política de Cookies para prestar nuevos servicios o fuera necesario
        adaptarla a nuevas exigencias legislativas, se lo notificaremos.
      </p>

      <h2>Configuración en navegadores</h2>
      <p>
        Puede permitir, bloquear o eliminar las cookies instaladas en su dispositivo a través del
        menú de configuración de su navegador de internet, pudiendo configurarlo para que bloquee
        las cookies o alerte al usuario cuando un servidor quiera guardarla. Los siguientes enlaces
        proporcionan información en relación con cómo configurar y/o deshabilitar las cookies para
        cada uno de los principales navegadores del mercado a fin de que el usuario pueda decidir si
        acepta o no el uso de cookies.
      </p>
      <ul>
        <li>
          <a
            href="https://support.mozilla.org/es/kb/proteccion-antirrastreo-mejorada-en-firefox-para-e"
            target="_blank"
            rel="noreferrer noopener nofollow"
          >
            Firefox: menú Ajustes &gt; Privacidad &amp; Seguridad &gt; Cookies y datos del sitio
          </a>
        </li>
        <li>
          <a
            href="https://support.microsoft.com/es-es/help/4468242/microsoft-edge-browsing-data-and-privacy-microsoft-privacy"
            target="_blank"
            rel="noreferrer noopener nofollow"
          >
            Microsoft Edge: menú Configuración y más &gt; Configuración &gt; Privacidad, búsqueda y
            servicios
          </a>
        </li>
        <li>
          <a
            href="https://support.google.com/accounts/answer/61416?hl=es"
            target="_blank"
            rel="noreferrer noopener nofollow"
          >
            Google Chrome: menú Ajustes &gt; Configuración &gt; Seguridad y privacidad
          </a>
        </li>
        <li>
          <a
            href="https://support.microsoft.com/es-es/help/17442/windows-internet-explorer-delete-manage-cookies"
            target="_blank"
            rel="noreferrer noopener nofollow"
          >
            Microsoft Internet Explorer: menú Herramientas &gt; Opciones de Internet &gt; Privacidad
            &gt; Configuración
          </a>
        </li>
        <li>
          <a
            href="https://support.apple.com/es-es/guide/safari/sfri11471/mac"
            target="_blank"
            rel="noreferrer noopener nofollow"
          >
            Safari: Safari &gt; Preferencias &gt; Privacidad
          </a>
        </li>
        <li>
          <a
            href="https://support.google.com/chrome/answer/95647?co=GENIE.Platform%3DAndroid&hl=es-419"
            target="_blank"
            rel="noreferrer noopener nofollow"
          >
            Chrome para Android: menú Ajustes &gt; Configuración &gt; Configuración de sitios web
            &gt; Cookies
          </a>
        </li>
        <li>
          <a
            href="https://support.apple.com/es-es/HT201265"
            target="_blank"
            rel="noreferrer noopener nofollow"
          >
            Safari para iOS: menú Ajustes &gt; Safari &gt; Avanzado &gt; Datos de sitios web
          </a>
        </li>
      </ul>

      <h2>Gestión de preferencias</h2>
      <p>Puede gestionar sus preferencias de cookies en esta web pulsando el siguiente botón:</p>
      <button type="button" className={REVOKE_BTN_CLASS} onClick={denyConsent}>
        Revocar consentimiento
      </button>
    </LegalDocumentShell>
  );
}
