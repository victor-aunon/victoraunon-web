'use client';
import { siteConfig } from 'app/commonMetadata';
import useCookieConsent from 'hooks/useCookieConsent';
import { CookiesTable } from 'components/Cookies';
import { useI18n } from 'src/i18n/I18nProvider';

import type { JSX } from 'react';

export default function Cookies(): JSX.Element {
  const { name } = siteConfig;
  const { locale } = useI18n();
  const { denyConsent } = useCookieConsent();

  const btnSecondary =
    'my-2 bg-zinc-950 text-indigo-400 border border-indigo-600 rounded-md px-3 py-1.5 font-semibold text-base hover:text-indigo-300 active:scale-95 transition-all';

  if (locale === 'en') {
    return (
      <section className="mt-8">
        <h1 className="text-4xl pb-1.5">Cookies Policy</h1>
        <p className="max-w-[65ch] text-pretty">
          On <strong>{name}</strong> we use cookies or other files with similar functionality
          (hereinafter, &ldquo;cookies&rdquo;) to understand how you use our services and improve
          them. <strong>{name}</strong> is responsible for these cookies and for processing the data
          obtained through them, whether first-party or third-party, deciding on the purpose,
          content, and use of the collected information.
        </p>
        <p className="max-w-[65ch] text-pretty">
          The purpose of this policy is to inform you clearly and in detail about what a cookie is,
          what it is used for, what types of cookies we use, and how you can configure or disable
          them.
        </p>
        <p className="max-w-[65ch] text-pretty">
          A cookie is a small text file stored in your browser when you visit our website that
          records information about your browsing session. Some cookies are essential for the proper
          functioning of websites — such as technical or user-interface customization cookies —
          whereas others, like analytics or behavioral advertising cookies, require us to inform you
          and obtain your consent before using them.
        </p>
        <p className="max-w-[65ch] text-pretty">
          Below, so that you can give fully informed consent, we explain what each category of
          cookie consists of and its purpose:
        </p>
        <ul className="py-4">
          <li className="list-[square] ml-6 marker:text-1xl">
            <p className="max-w-[65ch] text-pretty">
              <strong>Technical cookies</strong> allow users to browse a website, platform, or
              application and use its different options or services — including site management and
              operation, identifying sessions, accessing restricted areas, or managing security. The
              website cannot function properly without these cookies, so they are considered
              essential and do not require your consent.
            </p>
          </li>
          <li className="list-[square] ml-6 marker:text-1xl">
            <p className="max-w-[65ch] text-pretty">
              <strong>Preference or customization cookies</strong> allow the website to remember
              information that changes the way the site behaves or looks so that users access the
              service with specific features (such as language, search result counts, or region).
              When the user explicitly chooses these features, they are considered a requested
              service and do not require prior consent.
            </p>
          </li>
          <li className="list-[square] ml-6 marker:text-1xl">
            <p className="max-w-[65ch] text-pretty">
              <strong>Analytics or measurement cookies</strong> help us understand how visitors
              interact with the website and perform statistical analysis of how users use our
              services. The information collected is used to measure site activity and introduce
              improvements to the products and services offered.
            </p>
          </li>
          <li className="list-[square] ml-6 marker:text-1xl">
            <p className="max-w-[65ch] text-pretty">
              <strong>Marketing or behavioral advertising cookies</strong> store information about
              user behavior obtained through continuous observation of browsing habits, enabling the
              creation of a specific profile to display relevant advertisements.
            </p>
          </li>
        </ul>
        <p className="max-w-[65ch] text-pretty">
          <strong>{name}</strong> uses first-party and third-party technical, customization, and
          analytics cookies for the purposes detailed in the following cookie declaration:
        </p>
        <CookiesTable />
        <p className="max-w-[65ch] text-pretty">
          For analytics cookies we require your consent, which you can provide by clicking the
          &ldquo;Accept all&rdquo; button in the information banner displayed when visiting our
          website.
        </p>
        <p className="max-w-[65ch] text-pretty">
          If you disable cookies, you will still be able to access the website, though browsing may
          not be optimal and some services might not work properly.
        </p>
        <p className="max-w-[65ch] text-pretty">
          If in the future <strong>{name}</strong> uses cookie types other than those listed in this
          Cookies Policy to provide new services or comply with new legal requirements, we will
          notify you.
        </p>
        <p className="max-w-[65ch] text-pretty">
          You can allow, block, or delete cookies installed on your device through your browser
          settings. The following links provide instructions on how to configure or disable cookies
          in the main browsers:
        </p>
        <ul>
          <li className="list-[square] ml-6 marker:text-1xl">
            <a
              href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop"
              target="_blank"
              rel="noreferrer noopener nofollow"
              className="font-semibold hover:underline"
            >
              Firefox: Settings &gt; Privacy &amp; Security &gt; Cookies and Site Data
            </a>
          </li>
          <li className="list-[square] ml-6 marker:text-1xl">
            <a
              href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
              target="_blank"
              rel="noreferrer noopener nofollow"
              className="font-semibold hover:underline"
            >
              Microsoft Edge: Settings and more &gt; Settings &gt; Privacy, search, and services
            </a>
          </li>
          <li className="list-[square] ml-6 marker:text-1xl">
            <a
              href="https://support.google.com/accounts/answer/61416?hl=en"
              target="_blank"
              rel="noreferrer noopener nofollow"
              className="font-semibold hover:underline"
            >
              Google Chrome: Settings &gt; Privacy and security &gt; Cookies and other site data
            </a>
          </li>
          <li className="list-[square] ml-6 marker:text-1xl">
            <a
              href="https://support.apple.com/en-us/guide/safari/sfri11471/mac"
              target="_blank"
              rel="noreferrer noopener nofollow"
              className="font-semibold hover:underline"
            >
              Safari: Safari &gt; Settings &gt; Privacy
            </a>
          </li>
          <li className="list-[square] ml-6 marker:text-1xl">
            <a
              href="https://support.google.com/chrome/answer/95647?co=GENIE.Platform%3DAndroid&hl=en"
              target="_blank"
              rel="noreferrer noopener nofollow"
              className="font-semibold hover:underline"
            >
              Chrome for Android: Settings &gt; Site settings &gt; Cookies
            </a>
          </li>
          <li className="list-[square] ml-6 marker:text-1xl">
            <a
              href="https://support.apple.com/en-us/HT201265"
              target="_blank"
              rel="noreferrer noopener nofollow"
              className="font-semibold hover:underline"
            >
              Safari for iOS: Settings &gt; Safari &gt; Advanced &gt; Website Data
            </a>
          </li>
        </ul>
        <p className="max-w-[65ch] text-pretty">
          You can manage or revoke your cookie preferences on this website by clicking the button
          below:
        </p>
        <button className={btnSecondary} onClick={denyConsent}>
          Revoke consent
        </button>
      </section>
    );
  }

  return (
    <section className="mt-8">
      <h1 className="text-4xl pb-1.5">Política de cookies</h1>
      <p className="max-w-[65ch] text-pretty">
        En <strong>{name}</strong> utilizamos las cookies u otros archivos de funcionalidad similar
        (en adelante, “cookies”) para saber cómo utilizas nuestros servicios y poder mejorarlos.
        <strong>{name}</strong> es responsable de las cookies y del tratamiento de los datos
        obtenidos a través de estas, ya sean propias o de terceros, decidiendo sobre la finalidad,
        contenido y uso del tratamiento de la información recabada.
      </p>
      <p className="max-w-[65ch] text-pretty">
        El objetivo de esta política es informarle de manera clara y detallada de qué es una cookie,
        cuál es su finalidad, qué tipo de cookies utilizamos y cómo configurarlas o en su caso
        deshabilitarlas.
      </p>
      <p className="max-w-[65ch] text-pretty">
        Una cookie es un pequeño archivo de texto que se almacena en su navegador cuando visita
        nuestra página web y que guarda información sobre la navegación que realiza. Algunas cookies
        resultan esenciales para el buen funcionamiento de las páginas web, como es el caso de las
        cookies técnicas o de personalización de la interfaz de usuario, aunque otras, como las
        cookies de análisis o las de publicidad comportamental, requieren que le informemos y
        recabar su consentimiento para ser utilizadas por nuestra parte.
      </p>
      <p className="max-w-[65ch] text-pretty">
        A continuación, y con el objetivo de que pueda prestar un consentimiento plenamente
        informado, le detallamos la información de en qué consiste y cuál es la finalidad de cada
        tipo de cookie.
      </p>
      <ul className="py-4">
        <li className="list-[square] ml-6 marker:text-1xl">
          <p className="max-w-[65ch] text-pretty">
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
        <li className="list-[square] ml-6 marker:text-1xl">
          <p className="max-w-[65ch] text-pretty">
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
        <li className="list-[square] ml-6 marker:text-1xl">
          <p className="max-w-[65ch] text-pretty">
            Las <strong>Cookies de análisis o medición</strong> son aquellas que permiten comprender
            cómo interactúan los visitantes con las páginas web y así realizar el análisis
            estadístico del uso que hacen los usuarios de la web de los servicios prestados. La
            información recogida se utiliza en la medición de la actividad de los sitios web o
            aplicación con el fin de introducir mejoras en los productos y servicios ofrecidos por
            el responsable.
          </p>
        </li>
        <li className="list-[square] ml-6 marker:text-1xl">
          <p className="max-w-[65ch] text-pretty">
            Las <strong>Cookies de márketing o publicidad comportamental </strong> almacenan
            información del comportamiento de los usuarios obtenida a través de la observación
            continuada de sus hábitos de navegación, lo que permite desarrollar un perfil específico
            para mostrar anuncios relevantes y atractivos para el usuario individual, y por lo
            tanto, más valiosos para los terceros anunciantes.
          </p>
        </li>
      </ul>
      <p className="max-w-[65ch] text-pretty">
        <strong>{name}</strong> está utilizando cookies propias y de terceros de tipo técnicas,
        personalización, análisis, para las finalidades que a continuación se exponen en la
        siguiente declaración de cookies:
      </p>
      <CookiesTable />
      <p className="max-w-[65ch] text-pretty">
        Para las cookies de análisis necesitamos su consentimiento que podremos obtener si pulsa en
        el botón “Acepto” en el mensaje de información que se muestra al acceder a nuestra página
        web.
      </p>
      <p className="max-w-[65ch] text-pretty">
        Si desactiva las cookies, podrá seguir accediendo a la web pero puede que la navegación por
        esta no sea óptima y alguno de los servicios ofrecidos no funcionen correctamente.
      </p>
      <p className="max-w-[65ch] text-pretty">
        Si en un futuro <strong>{name}</strong> llegara a utilizar tipos de cookies diferentes a las
        contempladas en esta Política de Cookies para prestar nuevos servicios o fuera necesario
        adaptarla a nuevas exigencias legislativas, se lo notificaremos.
      </p>
      <p className="max-w-[65ch] text-pretty">
        Puede permitir, bloquear o eliminar las cookies instaladas en su dispositivo a través del
        menú de configuración de su navegador de internet, pudiendo configurarlo para que bloquee
        las cookies o alerte al usuario cuando un servidor quiera guardarla. Los siguientes enlaces
        proporcionan información en relación con cómo configurar y/o deshabilitar las cookies para
        cada uno de los principales navegadores del mercado a fin de que el usuario pueda decidir si
        acepta o no el uso de cookies.
      </p>
      <ul>
        <li className="list-[square] ml-6 marker:text-1xl">
          <a
            href="https://support.mozilla.org/es/kb/proteccion-antirrastreo-mejorada-en-firefox-para-e"
            target="_blank"
            rel="noreferrer noopener nofollow"
            className="font-semibold hover:underline"
          >
            Firefox: menú Ajustes &gt; Privacidad & Seguridad &gt; Cookies y datos del sitio
          </a>
        </li>
        <li className="list-[square] ml-6 marker:text-1xl">
          <a
            href="https://support.microsoft.com/es-es/help/4468242/microsoft-edge-browsing-data-and-privacy-microsoft-privacy"
            target="_blank"
            rel="noreferrer noopener nofollow"
            className="font-semibold hover:underline"
          >
            Microsoft Edge: menú Configuración y más &gt; Configuración &gt; Privacidad, búsqueda y
            servicios
          </a>
        </li>
        <li className="list-[square] ml-6 marker:text-1xl">
          <a
            href="https://support.google.com/accounts/answer/61416?hl=es"
            target="_blank"
            rel="noreferrer noopener nofollow"
            className="font-semibold hover:underline"
          >
            Google Chrome: menú Ajustes &gt; Configuración &gt; Seguridad y privacidad
          </a>
        </li>
        <li className="list-[square] ml-6 marker:text-1xl">
          <a
            href="https://support.microsoft.com/es-es/help/17442/windows-internet-explorer-delete-manage-cookies"
            target="_blank"
            rel="noreferrer noopener nofollow"
            className="font-semibold hover:underline"
          >
            Microsoft Internet Explorer: menú Herramientas &gt; Opciones de Internet &gt; Privacidad
            &gt; Configuración
          </a>
        </li>
        <li className="list-[square] ml-6 marker:text-1xl">
          <a
            href="https://support.apple.com/es-es/guide/safari/sfri11471/mac"
            target="_blank"
            rel="noreferrer noopener nofollow"
            className="font-semibold hover:underline"
          >
            Safari: Safari &gt; Preferencias &gt; Privacidad
          </a>
        </li>
        <li className="list-[square] ml-6 marker:text-1xl">
          <a
            href="https://support.google.com/chrome/answer/95647?co=GENIE.Platform%3DAndroid&hl=es-419"
            target="_blank"
            rel="noreferrer noopener nofollow"
            className="font-semibold hover:underline"
          >
            Chrome para Android: menú Ajustes &gt; Configuración &gt; Configuración de sitios web
            &gt; Cookies
          </a>
        </li>
        <li className="list-[square] ml-6 marker:text-1xl">
          <a
            href="https://support.apple.com/es-es/HT201265"
            target="_blank"
            rel="noreferrer noopener nofollow"
            className="font-semibold hover:underline"
          >
            Safari para iOS: menú Ajustes &gt; Safari &gt; Avanzado &gt; Datos de sitios web
          </a>
        </li>
      </ul>
      <p className="max-w-[65ch] text-pretty">
        Puede gestionar sus preferencias de cookies en esta web pulsando el siguiente botón
      </p>
      <button className={btnSecondary} onClick={denyConsent}>
        Revocar consentimiento
      </button>
    </section>
  );
}
