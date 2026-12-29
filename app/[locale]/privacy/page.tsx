import { siteConfig, commonMetadata, commonMetaOpenGraph } from 'app/commonMetadata';
import LegalDocumentShell from 'components/Legal/LegalDocumentShell';
import { getDictionary } from 'src/i18n/getDictionary';
import { buildLocalizedAlternates, getOpenGraphLocale } from 'src/i18n/metadata';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import type { Metadata } from 'next';

import type { JSX } from 'react';

const { holder, email, name, website } = siteConfig;

interface PrivacyPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const { privacyPage } = getDictionary(resolvedLocale);
  const alternates = buildLocalizedAlternates('privacy', resolvedLocale);

  return {
    ...commonMetadata,
    title: privacyPage.metaTitle,
    description: privacyPage.metaDescription,
    alternates,
    robots: 'noindex, nofollow, noarchive',
    openGraph: {
      ...commonMetaOpenGraph,
      url: String(alternates.canonical ?? ''),
      title: privacyPage.metaTitle,
      description: privacyPage.metaDescription,
      locale: getOpenGraphLocale(resolvedLocale),
    },
  };
}

export default async function Privacy({ params }: PrivacyPageProps): Promise<JSX.Element> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;

  if (resolvedLocale === 'en') {
    return (
      <LegalDocumentShell
        eyebrow="Data Protection · GDPR"
        referenceCode="POLICY N° 02"
        title="Privacy Policy"
        subtitle="How we collect, process, retain, and safeguard your personal data under Regulation (EU) 2016/679 (GDPR) and Spanish LOPDGDD."
      >
        <p>
          <strong>{name}</strong> makes this Privacy Policy available via https://{website} to
          inform you in detail about how we process your personal data and protect your privacy. Any
          future updates will be published on this website so you can review the updated terms.
        </p>
        <p>
          In compliance with Regulation (EU) 2016/679 (General Data Protection Regulation — GDPR)
          and Spanish Organic Law 3/2018 of December 5 on Personal Data Protection and Guarantee of
          Digital Rights (LOPDGDD), we inform you of the following:
        </p>

        <ol>
          <li>
            <h2>Data Controller</h2>
            <p>
              Controller: <strong>{holder}</strong>
            </p>
            <p>
              Email: <strong>{email}</strong>
            </p>
          </li>
          <li>
            <h2>For what purpose and on what legal basis do we process your personal data?</h2>
            <p>
              At <strong>{name}</strong> we collect and process your personal information to manage
              our relationship with you for the following main purposes and legal bases (Art. 6.1
              GDPR):
            </p>
            <ul>
              <li>
                <p>
                  <strong>Contact inquiries and pre-contractual requests</strong> (Art. 6.1.b /
                  6.1.a GDPR): handling inquiries, proposals, and messages sent via the contact
                  form, email, or WhatsApp.
                </p>
              </li>
              <li>
                <p>
                  <strong>Scheduling calls and meetings</strong> (Art. 6.1.b GDPR): managing
                  bookings and technical calls scheduled through <strong>Cal.com</strong>.
                </p>
              </li>
              <li>
                <p>
                  <strong>Delivery of contracted services</strong> (Art. 6.1.b / 6.1.c GDPR):
                  managing collaborations, technical consulting, and legal/tax billing obligations.
                </p>
              </li>
              <li>
                <p>
                  <strong>Newsletter and editorial updates</strong> (Art. 6.1.a GDPR): sending
                  articles, notes, or service updates only when you have explicitly subscribed, with
                  the option to unsubscribe at any time.
                </p>
              </li>
              <li>
                <p>
                  <strong>Blog comments</strong> (Art. 6.1.a GDPR): enabling participation in
                  article discussions via <strong>Disqus</strong> only when you explicitly consent
                  to comment cookies.
                </p>
              </li>
              <li>
                <p>
                  <strong>Security and aggregate analytics</strong> (Art. 6.1.f GDPR): preventing
                  abuse/spam on forms and measuring aggregate traffic without cookies or personal
                  tracking via self-hosted <strong>Umami</strong>.
                </p>
              </li>
            </ul>
          </li>
          <li>
            <h2>How do we collect your information?</h2>
            <p>
              We collect personal information through the website forms (contact and newsletter),
              booking links, and direct contact channels, always informing you at the time of
              collection about the controller, purpose, legal basis, retention period, and how to
              exercise your rights.
            </p>
            <p>
              Generally, processed information is limited to identifying and contact data (name,
              email address, phone number if you contact us via WhatsApp, message content, and
              meeting scheduling details such as time zone) and, where a commercial engagement
              exists, billing and tax details.
            </p>
            <p>
              <strong>{name}</strong> also maintains public profiles on external platforms (such as
              GitHub and LinkedIn), which operate under their own privacy policies. We recommend
              reviewing those policies before interacting on external platforms.
            </p>
          </li>
          <li>
            <h2>User Responsibility</h2>
            <p>
              By providing your data through electronic channels, you confirm that you are over 14
              years of age and that the information provided to <strong>{name}</strong> is truthful,
              accurate, complete, and up to date.
            </p>
          </li>
          <li>
            <h2>How long do we retain your information?</h2>
            <p>
              At <strong>{name}</strong> we retain your information only for the time necessary to
              fulfill the purpose for which it was collected and to comply with applicable legal
              obligations.
            </p>
            <p>
              Data submitted for general inquiries will be retained for a maximum of 1 year from
              collection if no contractual relationship is established, or until you request its
              erasure. Newsletter subscription data is retained until you unsubscribe or request
              deletion.
            </p>
            <p>
              Where a contractual relationship exists, data will be retained for its duration and
              subsequently blocked strictly for the statutory period required to address potential
              legal and tax liabilities.
            </p>
          </li>
          <li>
            <h2>Who do we share your data with? (Processors and Tools)</h2>
            <p>
              <strong>{name}</strong> does not sell your personal data. We only share data where
              required by law (Public Authorities, Judges, and Courts) or with trusted technical
              providers acting as data processors strictly to operate this website and manage
              communications:
            </p>
            <ul>
              <li>
                <p>
                  <strong>Resend</strong> (Resend, Inc.): transactional email delivery (contact form
                  notifications) and newsletter audience management.
                </p>
              </li>
              <li>
                <p>
                  <strong>Cal.com</strong> (Cal.com, Inc.): appointment and call scheduling when you
                  book a session via our external booking link.
                </p>
              </li>
              <li>
                <p>
                  <strong>Disqus</strong> (Disqus, Inc.): blog comment system, loaded exclusively
                  when you grant explicit consent for comment cookies.
                </p>
              </li>
              <li>
                <p>
                  <strong>WhatsApp &amp; WAHA</strong>: when you initiate contact via WhatsApp,
                  messages transit through WhatsApp (Meta Platforms Ireland Ltd. / Meta Platforms,
                  Inc.) and are technically handled via our self-hosted <strong>WAHA</strong>{' '}
                  instance.
                </p>
              </li>
              <li>
                <p>
                  <strong>Self-hosted internal infrastructure</strong>: we use self-hosted{' '}
                  <strong>NocoDB</strong> (internal CRM/database to organize inquiries and project
                  tracking), <strong>n8n</strong> (workflow automation connecting contact forms,
                  email, calendar, messaging, and internal records), and <strong>Umami</strong>{' '}
                  (cookieless aggregate web analytics without storing personal data) on our own
                  controlled server infrastructure.
                </p>
              </li>
            </ul>
          </li>
          <li>
            <h2>International Data Transfers</h2>
            <p>
              Our self-hosted tools (<strong>Umami</strong>, <strong>NocoDB</strong>,{' '}
              <strong>n8n</strong>, and <strong>WAHA</strong>) run on server infrastructure under
              our direct control.
            </p>
            <p>
              However, certain external services used for email delivery (<strong>Resend</strong>),
              meeting scheduling (<strong>Cal.com</strong>), optional blog comments (
              <strong>Disqus</strong>, only with prior consent), and optional messaging via{' '}
              <strong>WhatsApp</strong> (Meta) may involve international data transfers to the
              United States or outside the European Economic Area (EEA). In all such cases,
              transfers are safeguarded under GDPR mechanisms such as the EU-U.S. Data Privacy
              Framework (DPF) and/or Standard Contractual Clauses (SCCs) approved by the European
              Commission.
            </p>
          </li>
          <li>
            <h2>What are your rights and how can you exercise them?</h2>
            <p>
              Under data protection law, you have the right of access, rectification, erasure
              (&ldquo;right to be forgotten&rdquo;), restriction of processing, data portability,
              objection, and not to be subject to solely automated individual decision-making.
            </p>
            <ul>
              <li>
                <p>
                  Exercising your rights is free of charge (unless requests are manifestly unfounded
                  or excessive).
                </p>
              </li>
              <li>
                <p>
                  We will respond within one month (extendable by two further months for complex
                  requests).
                </p>
              </li>
            </ul>
            <p>
              To exercise any of these rights, send a written request to <strong>{holder}</strong>{' '}
              at <strong>{email}</strong> with the subject &ldquo;Data Protection Rights
              Request&rdquo; and proof of identity. You may also use the official Spanish Data
              Protection Agency (AEPD) forms:
            </p>
            <ul>
              <li>
                <a
                  href="https://www.aepd.es/media/formularios/formulario-derecho-de-acceso.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Right of access form (AEPD)
                </a>
              </li>
              <li>
                <a
                  href="https://www.aepd.es/media/formularios/formulario-derecho-de-rectificacion.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Right of rectification form (AEPD)
                </a>
              </li>
              <li>
                <a
                  href="https://www.aepd.es/media/formularios/formulario-derecho-de-oposicion.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Right to object form (AEPD)
                </a>
              </li>
              <li>
                <a
                  href="https://www.aepd.es/media/formularios/formulario-derecho-de-supresion.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Right to erasure form (AEPD)
                </a>
              </li>
              <li>
                <a
                  href="https://www.aepd.es/media/formularios/formulario-derecho-de-limitacion.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Right to restriction of processing form (AEPD)
                </a>
              </li>
              <li>
                <a
                  href="https://www.aepd.es/media/formularios/formulario-derecho-de-portabilidad.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Right to data portability form (AEPD)
                </a>
              </li>
              <li>
                <a
                  href="https://www.aepd.es/media/formularios/formulario-derecho-de-oposicion-decisiones-automatizadas.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Right against automated individual decisions form (AEPD)
                </a>
              </li>
            </ul>
            <p>
              If you believe your rights have not been properly addressed, you may lodge a complaint
              with the Spanish Data Protection Agency (Agencia Española de Protección de Datos, C/
              Jorge Juan, 6 – 28001 Madrid).
            </p>
          </li>
          <li>
            <h2>How do we protect your information?</h2>
            <p>
              <strong>{name}</strong> is committed to protecting your personal information using
              reasonable technical, organizational, and physical security measures reviewed
              periodically. In the event of a personal data breach under our control, we will
              investigate the incident and notify the Supervisory Authority and affected users where
              required by law.
            </p>
          </li>
        </ol>
      </LegalDocumentShell>
    );
  }
  return (
    <LegalDocumentShell
      eyebrow="Protección de Datos · RGPD"
      referenceCode="POLÍTICA N° 02"
      title="Política de Privacidad"
      subtitle="Información detallada sobre cómo recabamos, tratamos, conservamos y protegemos tus datos personales conforme al RGPD y la LOPDGDD."
    >
      <p>
        <strong>{name}</strong> pone a su disposición a través de la página web https://{website} la
        presente política de privacidad con la finalidad de informarle, de forma detallada, sobre
        cómo tratamos sus datos personales y protegemos su privacidad y la información que nos
        proporciona. En caso de introducir modificaciones en un futuro sobre la misma se lo
        comunicaremos a través de la página web o a través de otros medios de modo que pueda conocer
        las nuevas condiciones de privacidad introducidas.
      </p>
      <p>
        En cumplimiento del Reglamento (UE) 2016/679, General de Protección de Datos y de la Ley
        Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los
        derechos digitales le informamos de lo siguiente:
      </p>

      <ol>
        <li>
          <h2>Datos identificativos</h2>
          <p>
            Titular: <strong>{holder}</strong>
          </p>
          <p>
            Correo electrónico: <strong>{email}</strong>
          </p>
        </li>
        <li>
          <h2>¿Con qué finalidad y base legal tratamos sus datos personales?</h2>
          <p>
            En <strong>{name}</strong> recabamos y tratamos su información personal para gestionar
            la relación que mantenemos con usted conforme a las siguientes finalidades y bases
            legitimadoras (art. 6.1 RGPD):
          </p>
          <ul>
            <li>
              <p>
                <strong>Atención de consultas y solicitudes precontractuales</strong> (art. 6.1.b /
                6.1.a RGPD): canalizar las solicitudes de información, propuestas y mensajes
                enviados a través del formulario de contacto, correo electrónico o WhatsApp.
              </p>
            </li>
            <li>
              <p>
                <strong>Programación de llamadas y reuniones</strong> (art. 6.1.b RGPD): gestionar
                las reservas de citas técnicas agendadas mediante <strong>Cal.com</strong>.
              </p>
            </li>
            <li>
              <p>
                <strong>Prestación y contratación de servicios</strong> (art. 6.1.b / 6.1.c RGPD):
                gestión de colaboraciones, consultoría técnica y cumplimiento de obligaciones
                legales y fiscales de facturación.
              </p>
            </li>
            <li>
              <p>
                <strong>Newsletter y comunicaciones editoriales</strong> (art. 6.1.a RGPD): envío de
                artículos, notas técnicas o novedades únicamente cuando usted se haya suscrito de
                forma expresa, pudiendo darse de baja en cualquier momento.
              </p>
            </li>
            <li>
              <p>
                <strong>Comentarios en el blog</strong> (art. 6.1.a RGPD): habilitar la
                participación en los comentarios de artículos a través de <strong>Disqus</strong>{' '}
                únicamente si presta su consentimiento previo a las cookies de comentarios.
              </p>
            </li>
            <li>
              <p>
                <strong>Seguridad y medición agregada</strong> (art. 6.1.f RGPD): protección frente
                a abuso o spam en formularios y medición estadística agregada del tráfico sin
                cookies ni perfilado mediante <strong>Umami</strong> autoalojado.
              </p>
            </li>
          </ul>
        </li>
        <li>
          <h2>¿Cómo recabamos su información?</h2>
          <p>
            Recabamos su información personal a través de los formularios del sitio web (contacto y
            newsletter), enlaces de reserva de citas y canales directos de comunicación, informando
            siempre en el momento de la recogida sobre el responsable, finalidad, base legal,
            destinatarios, plazo de conservación y ejercicio de derechos.
          </p>
          <p>
            En general, la información personal que tratamos se limita a datos identificativos y de
            contacto (nombre, correo electrónico, teléfono si contacta por WhatsApp, contenido del
            mensaje y datos de reserva como zona horaria) y, únicamente en caso de formalizarse una
            contratación, datos fiscales y de facturación.
          </p>
          <p>
            <strong>{name}</strong> mantiene además perfiles públicos en plataformas externas (como
            GitHub y LinkedIn), que cuentan con sus propias políticas de privacidad. Le recomendamos
            consultarlas antes de interactuar en dichas plataformas.
          </p>
        </li>
        <li>
          <h2>Responsabilidad del usuario</h2>
          <p>
            Al facilitarnos sus datos a través de canales electrónicos, el usuario garantiza que es
            mayor de 14 años y que los datos facilitados a <strong>{name}</strong> son verdaderos,
            exactos, completos y actualizados. A estos efectos, el usuario confirma que responde de
            la veracidad de los datos comunicados y que mantendrá convenientemente actualizada dicha
            información de modo que responda a su situación real, haciéndose responsable de los
            datos falsos e inexactos que pudiera proporcionar, así como de los daños y perjuicios,
            directos o indirectos, que pudieran derivarse.
          </p>
        </li>
        <li>
          <h2>¿Cuánto conservamos su información?</h2>
          <p>
            En <strong>{name}</strong> sólo conservamos su información por el periodo de tiempo
            necesario para cumplir con la finalidad para la que fue recogida, dar cumplimiento a las
            obligaciones legales que nos vienen impuestas y atender las posibles responsabilidades
            que pudieran derivar del cumplimiento de la finalidad por la que los datos fueron
            recabados.
          </p>
          <p>
            Los datos facilitados para responder a solicitudes de información o consultas se
            conservarán por un máximo de 1 año desde su recogida si no se formaliza una relación
            contractual, o hasta que solicite su supresión. En el caso de la newsletter, los datos
            se conservarán mientras mantenga activa su suscripción y hasta que solicite la baja.
          </p>
          <p>
            En todo caso, y por regla general, mantendremos su información personal mientras exista
            una relación contractual que nos vincule o usted no ejerza su derecho de supresión y/o
            limitación del tratamiento, en cuyo caso, la información será bloqueada sin darle uso
            más allá de su conservación, mientras pueda ser necesaria para el ejercicio o defensa de
            reclamaciones o pudiera derivarse algún tipo de responsabilidad legal o fiscal que
            tuviera que ser atendida.
          </p>
        </li>
        <li>
          <h2>¿A quién comunicamos sus datos? (Encargados y herramientas)</h2>
          <p>
            En <strong>{name}</strong> no vendemos sus datos personales. Únicamente podrán ser
            comunicados cuando exista una obligación legal (Administraciones Públicas, Jueces y
            Tribunales) o tratados por proveedores tecnológicos que actúan como encargados del
            tratamiento estrictamente para prestar los servicios de esta web y gestionar las
            comunicaciones:
          </p>
          <ul>
            <li>
              <p>
                <strong>Resend</strong> (Resend, Inc.): envío de correos electrónicos
                transaccionales (notificaciones del formulario de contacto) y gestión de la lista de
                suscriptores de la newsletter.
              </p>
            </li>
            <li>
              <p>
                <strong>Cal.com</strong> (Cal.com, Inc.): gestión de reservas y programación de
                llamadas o reuniones cuando usted agenda una cita a través del enlace de reservas.
              </p>
            </li>
            <li>
              <p>
                <strong>Disqus</strong> (Disqus, Inc.): sistema de comentarios en artículos del
                blog, que solo se carga si usted acepta previamente las cookies de comentarios.
              </p>
            </li>
            <li>
              <p>
                <strong>WhatsApp y WAHA</strong>: cuando usted inicia contacto a través de WhatsApp,
                las comunicaciones transitan por la plataforma WhatsApp (Meta Platforms Ireland Ltd.
                / Meta Platforms, Inc.) y se gestionan técnicamente mediante nuestra instancia
                autoalojada de <strong>WAHA</strong>.
              </p>
            </li>
            <li>
              <p>
                <strong>Infraestructura propia (autoalojada)</strong>: utilizamos instancias
                autoalojadas bajo nuestro control directo de <strong>NocoDB</strong> (base de datos
                y CRM interno para organizar solicitudes de contacto y seguimiento de proyectos),{' '}
                <strong>n8n</strong> (automatización de flujos internos entre formularios, correo,
                agenda, mensajería y base de datos) y <strong>Umami</strong> (analítica web agregada
                sin cookies ni almacenamiento de datos personales).
              </p>
            </li>
          </ul>
        </li>
        <li>
          <h2>Transferencias internacionales de datos</h2>
          <p>
            Las herramientas autoalojadas (<strong>Umami</strong>, <strong>NocoDB</strong>,{' '}
            <strong>n8n</strong> y <strong>WAHA</strong>) operan sobre infraestructura propia bajo
            control directo del titular.
          </p>
          <p>
            No obstante, el uso de servicios externos como <strong>Resend</strong> (envío de correo
            y newsletter), <strong>Cal.com</strong> (reserva de citas), <strong>Disqus</strong>{' '}
            (comentarios del blog, solo con consentimiento previo) y <strong>WhatsApp</strong>{' '}
            (Meta, si elige ese canal de contacto) puede implicar transferencias internacionales de
            datos a Estados Unidos o fuera del Espacio Económico Europeo (EEE). En todos los casos,
            dichas transferencias se realizan al amparo de garantías adecuadas conforme al RGPD,
            tales como el Marco de Privacidad de Datos UE-EE. UU. (Data Privacy Framework) y/o
            Cláusulas Contractuales Tipo aprobadas por la Comisión Europea.
          </p>
        </li>
        <li>
          <h2>
            ¿Cuáles son sus derechos con relación al tratamiento de sus datos y cómo puede
            ejercerlos?
          </h2>
          <p>
            La normativa en materia de protección de datos permite que pueda ejercer sus derechos de
            acceso, rectificación, supresión y portabilidad de datos y oposición y limitación a su
            tratamiento, así como a no ser objeto de decisiones basadas únicamente en el tratamiento
            automatizado de sus datos, cuando proceda.
          </p>
          <p>Estos derechos se caracterizan por lo siguiente:</p>
          <ul>
            <li>
              <p>
                Su ejercicio es gratuito, salvo que se trate de solicitudes manifiestamente
                infundadas o excesivas (p. ej., carácter repetitivo), en cuyo caso{' '}
                <strong>{name}</strong> podrá cobrar un canon proporcional a los costes
                administrativos soportados o negarse a actuar
              </p>
            </li>
            <li>
              <p>
                Puede ejercer los derechos directamente o por medio de tu representante legal o
                voluntario.
              </p>
            </li>
            <li>
              <p>
                Debemos responder a su solicitud en el plazo de un mes, aunque, si se tiene en
                cuenta la complejidad y número de solicitudes, se puede prorrogar el plazo en otros
                dos meses más.
              </p>
            </li>
            <li>
              <p>
                Tenemos la obligación de informarle sobre los medios para ejercitar estos derechos,
                los cuales deben ser accesibles y sin poder denegarle el ejercicio del derecho por
                el solo motivo de optar por otro medio. Si la solicitud se presenta por medios
                electrónicos, la información se facilitará por estos medios cuando sea posible,
                salvo que nos solicite que sea de otro modo.
              </p>
            </li>
            <li>
              <p>
                Si <strong>{name}</strong> no da curso a la solicitud, le informará, a más tardar en
                un mes, de las razones de su no actuación y la posibilidad de reclamar ante una
                Autoridad de Control.
              </p>
            </li>
          </ul>
          <p>
            A fin de facilitar su ejercicio, le facilitamos los enlaces al formulario de solicitud
            de cada uno de los derechos:
          </p>
          <ul>
            <li>
              <a
                href="https://www.aepd.es/media/formularios/formulario-derecho-de-acceso.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Formulario ejercicio del derecho de acceso
              </a>
            </li>
            <li>
              <a
                href="https://www.aepd.es/media/formularios/formulario-derecho-de-rectificacion.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Formulario de ejercicio del derecho de rectificación
              </a>
            </li>
            <li>
              <a
                href="https://www.aepd.es/media/formularios/formulario-derecho-de-oposicion.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Formulario de ejercicio del derecho de oposición
              </a>
            </li>
            <li>
              <a
                href="https://www.aepd.es/media/formularios/formulario-derecho-de-supresion.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Formulario de ejercicio del derecho de supresión (derecho “al olvido”)
              </a>
            </li>
            <li>
              <a
                href="https://www.aepd.es/media/formularios/formulario-derecho-de-limitacion.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Formulario de ejercicio del derecho a la limitación del tratamiento
              </a>
            </li>
            <li>
              <a
                href="https://www.aepd.es/media/formularios/formulario-derecho-de-portabilidad.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Formulario de ejercicios del derecho a la portabilidad
              </a>
            </li>
            <li>
              <a
                href="https://www.aepd.es/media/formularios/formulario-derecho-de-oposicion-decisiones-automatizadas.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Formulario de ejercicio a no ser objeto de decisiones individuales automatizadas
              </a>
            </li>
          </ul>
          <p>
            Para ejercer sus derechos <strong>{name}</strong> pone a su disposición los siguientes
            medios:
          </p>
          <ol>
            <li>
              <p>
                Mediante solicitud escrita y firmada dirigida a <strong>{holder}</strong>, {email}.
                Ref. Ejercicio de Derechos LOPD.
              </p>
            </li>
            <li>
              <p>
                Enviando formulario escaneado y firmado a la dirección de correo electrónico {email}{' '}
                indicando en el asunto Ejercicio de Derechos LOPD
              </p>
            </li>
          </ol>
          <p>
            En ambos casos, deberá acreditar su identidad acompañando fotocopia o en su caso, copia
            escaneada, de su DNI o documento equivalente para poder verificar que sólo damos
            respuesta al interesado o su representante legal, debiendo aportar en este caso
            documento acreditativo de la representación.
          </p>
          <p>
            Asimismo, y especialmente si considera que no ha obtenido satisfacción plena en el
            ejercicio de sus derechos, le informamos que podrá presentar una reclamación ante la
            autoridad nacional de control dirigiéndose a estos efectos a la Agencia Española de
            Protección de Datos, C/ Jorge Juan, 6 – 28001 Madrid.
          </p>
        </li>
        <li>
          <h2>¿Cómo protegemos su información?</h2>
          <p>
            En <strong>{name}</strong> nos comprometemos a proteger su información personal.
          </p>
          <p>
            Utilizamos medidas, controles y procedimientos de carácter físico, organizativo y
            tecnológico, razonablemente fiables y efectivos, orientados a preservar la integridad y
            la seguridad de sus datos y garantizar su privacidad.
          </p>
          <p>
            Además, todo el personal con acceso a los datos personales ha sido formado y tiene
            conocimiento de sus obligaciones con relación a los tratamientos de sus datos
            personales.
          </p>
          <p>
            Todas estas medidas de seguridad son revisadas de forma periódica para garantizar su
            adecuación y efectividad.
          </p>
          <p>
            Sin embargo, la seguridad absoluta no se puede garantizar y no existe ningún sistema de
            seguridad que sea impenetrable por lo que, en el caso de cualquier información objeto de
            tratamiento y bajo nuestro control se viese comprometida como consecuencia de una brecha
            de seguridad, tomaremos las medidas adecuadas para investigar el incidente, notificarlo
            a la Autoridad de Control y, en su caso, a aquellos usuarios que se hubieran podido ver
            afectados para que tomen las medidas adecuadas.
          </p>
        </li>
      </ol>
    </LegalDocumentShell>
  );
}
