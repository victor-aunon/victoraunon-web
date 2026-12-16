import { siteConfig, commonMetadata, commonMetaOpenGraph } from 'app/commonMetadata';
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
      <section className="mt-8">
        <h1 className="text-4xl pb-1.5">Privacy Policy</h1>
        <p className="max-w-[65ch] text-pretty">
          <strong>{name}</strong> makes this Privacy Policy available via https://{website} to
          inform you in detail about how we process your personal data and protect your privacy. Any
          future updates will be published on this website so you can review the updated terms.
        </p>
        <p className="max-w-[65ch] text-pretty">
          In compliance with Regulation (EU) 2016/679 (General Data Protection Regulation — GDPR)
          and Spanish Organic Law 3/2018 of December 5 on Personal Data Protection and Guarantee of
          Digital Rights (LOPDGDD), we inform you of the following:
        </p>

        <ol className="py-4">
          <li className="list-[square] ml-6 marker:text-2xl">
            <h2 className="text-2xl">Data Controller</h2>
            <p>
              Controller: <strong>{holder}</strong>
            </p>
            <p>
              Email: <strong>{email}</strong>
            </p>
          </li>
          <li className="list-[square] ml-6 marker:text-2xl">
            <h2 className="text-2xl">For what purpose do we process your personal data?</h2>
            <p className="max-w-[65ch] text-pretty">
              At <strong>{name}</strong> we collect and process your personal information to manage
              our relationship with you for the following main purposes:
            </p>
            <ul>
              <li className="list-disc marker:text-xl ml-6">
                <p className="max-w-[65ch] text-pretty">
                  Managing and delivering the services and collaborations requested.
                </p>
              </li>
              <li className="list-disc marker:text-xl ml-6">
                <p className="max-w-[65ch] text-pretty">
                  Handling inquiries, suggestions, and requests sent via our contact channels.
                </p>
              </li>
              <li className="list-disc marker:text-xl ml-6">
                <p className="max-w-[65ch] text-pretty">
                  Keeping you informed about relevant updates, articles, or services only when you
                  have given explicit consent.
                </p>
              </li>
            </ul>
          </li>
          <li className="list-[square] ml-6 marker:text-2xl">
            <h2 className="text-2xl">How do we collect your information?</h2>
            <p className="max-w-[65ch] text-pretty">
              We collect personal information through the forms or direct contact channels on this
              website, always informing you at the time of collection about the controller, purpose,
              legal basis, retention period, and how to exercise your rights.
            </p>
            <p className="max-w-[65ch] text-pretty">
              Generally, processed information is limited to identifying contact data (name, email
              address, and message content) and, where a commercial engagement exists, billing
              details.
            </p>
            <p className="max-w-[65ch] text-pretty">
              <strong>{name}</strong> also maintains public profiles on social platforms (such as
              GitHub and LinkedIn), which operate under their own privacy policies. We recommend
              reviewing those policies before interacting on external platforms.
            </p>
          </li>
          <li className="list-[square] ml-6 marker:text-2xl">
            <h2 className="text-2xl">User Responsibility</h2>
            <p className="max-w-[65ch] text-pretty">
              By providing your data through electronic channels, you confirm that you are over 14
              years of age and that the information provided to <strong>{name}</strong> is truthful,
              accurate, complete, and up to date.
            </p>
          </li>
          <li className="list-[square] ml-6 marker:text-2xl">
            <h2 className="text-2xl">How long do we retain your information?</h2>
            <p className="max-w-[65ch] text-pretty">
              At <strong>{name}</strong> we retain your information only for the time necessary to
              fulfill the purpose for which it was collected and to comply with applicable legal
              obligations.
            </p>
            <p className="max-w-[65ch] text-pretty">
              Data submitted for general inquiries will be retained for a maximum of 1 year from
              collection if no contractual relationship is established, or until you request its
              erasure.
            </p>
            <p className="max-w-[65ch] text-pretty">
              Where a contractual relationship exists, data will be retained for its duration and
              subsequently blocked strictly for the statutory period required to address potential
              legal liabilities.
            </p>
          </li>
          <li className="list-[square] ml-6 marker:text-2xl">
            <h2 className="text-2xl">Who do we share your data with?</h2>
            <p className="max-w-[65ch] text-pretty">
              <strong>{name}</strong> does not sell or share your personal data with third parties,
              except where required by law or to Public Authorities, Judges, and Courts in the
              context of legal obligations.
            </p>
          </li>
          <li className="list-[square] ml-6 marker:text-2xl">
            <h2 className="text-2xl">International Data Transfers</h2>
            <p className="max-w-[65ch] text-pretty">
              No international transfers of your personal data are carried out outside the European
              Economic Area (EEA).
            </p>
          </li>
          <li className="list-[square] ml-6 marker:text-2xl">
            <h2 className="text-2xl">What are your rights and how can you exercise them?</h2>
            <p className="max-w-[65ch] text-pretty">
              Under data protection law, you have the right of access, rectification, erasure
              (&ldquo;right to be forgotten&rdquo;), restriction of processing, data portability,
              objection, and not to be subject to solely automated individual decision-making.
            </p>
            <ul>
              <li className="list-disc marker:text-xl ml-6">
                <p className="max-w-[65ch] text-pretty">
                  Exercising your rights is free of charge (unless requests are manifestly unfounded
                  or excessive).
                </p>
              </li>
              <li className="list-disc marker:text-xl ml-6">
                <p className="max-w-[65ch] text-pretty">
                  We will respond within one month (extendable by two further months for complex
                  requests).
                </p>
              </li>
            </ul>
            <p className="max-w-[65ch] text-pretty">
              To exercise any of these rights, send a written request to <strong>{holder}</strong>{' '}
              at <strong>{email}</strong> with the subject &ldquo;Data Protection Rights
              Request&rdquo; and proof of identity. You may also use the official Spanish Data
              Protection Agency (AEPD) forms:
            </p>
            <ul>
              <li className="list-disc marker:text-xl ml-6">
                <a
                  href="https://www.aepd.es/media/formularios/formulario-derecho-de-acceso.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:underline"
                >
                  Right of access form (AEPD)
                </a>
              </li>
              <li className="list-disc marker:text-xl ml-6">
                <a
                  href="https://www.aepd.es/media/formularios/formulario-derecho-de-rectificacion.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:underline"
                >
                  Right of rectification form (AEPD)
                </a>
              </li>
              <li className="list-disc marker:text-xl ml-6">
                <a
                  href="https://www.aepd.es/media/formularios/formulario-derecho-de-oposicion.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:underline"
                >
                  Right to object form (AEPD)
                </a>
              </li>
              <li className="list-disc marker:text-xl ml-6">
                <a
                  href="https://www.aepd.es/media/formularios/formulario-derecho-de-supresion.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:underline"
                >
                  Right to erasure form (AEPD)
                </a>
              </li>
              <li className="list-disc marker:text-xl ml-6">
                <a
                  href="https://www.aepd.es/media/formularios/formulario-derecho-de-limitacion.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:underline"
                >
                  Right to restriction of processing form (AEPD)
                </a>
              </li>
              <li className="list-disc marker:text-xl ml-6">
                <a
                  href="https://www.aepd.es/media/formularios/formulario-derecho-de-portabilidad.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:underline"
                >
                  Right to data portability form (AEPD)
                </a>
              </li>
              <li className="list-disc marker:text-xl ml-6">
                <a
                  href="https://www.aepd.es/media/formularios/formulario-derecho-de-oposicion-decisiones-automatizadas.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:underline"
                >
                  Right against automated individual decisions form (AEPD)
                </a>
              </li>
            </ul>
            <p className="max-w-[65ch] text-pretty">
              If you believe your rights have not been properly addressed, you may lodge a complaint
              with the Spanish Data Protection Agency (Agencia Española de Protección de Datos, C/
              Jorge Juan, 6 – 28001 Madrid).
            </p>
          </li>
          <li className="list-[square] ml-6 marker:text-2xl">
            <h2 className="text-2xl">How do we protect your information?</h2>
            <p className="max-w-[65ch] text-pretty">
              <strong>{name}</strong> is committed to protecting your personal information using
              reasonable technical, organizational, and physical security measures reviewed
              periodically. In the event of a personal data breach under our control, we will
              investigate the incident and notify the Supervisory Authority and affected users where
              required by law.
            </p>
          </li>
        </ol>
      </section>
    );
  }
  return (
    <section className="mt-8">
      <h1 className="text-4xl pb-1.5">Política de Privacidad</h1>
      <p className="max-w-[65ch] text-pretty">
        <strong>{name}</strong> pone a su disposición a través de la página web https://{website} la
        presente política de privacidad con la finalidad de informarle, de forma detallada, sobre
        cómo tratamos sus datos personales y protegemos su privacidad y la información que nos
        proporciona. En caso de introducir modificaciones en un futuro sobre la misma se lo
        comunicaremos a través de la página web o a través de otros medios de modo que pueda conocer
        las nuevas condiciones de privacidad introducidas.
      </p>
      <p className="max-w-[65ch] text-pretty">
        En cumplimiento del Reglamento (UE) 2016/679, General de Protección de Datos y de la Ley
        Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los
        derechos digitales le informamos de lo siguiente:
      </p>

      <ol className="py-4">
        <li className="list-[square] ml-6 marker:text-2xl">
          <h2 className="text-2xl">Datos identificativos</h2>
          <p>
            Titular: <strong>{holder}</strong>
          </p>
          <p>
            Correo electrónico: <strong>{email}</strong>
          </p>
        </li>
        <li className="list-[square] ml-6 marker:text-2xl">
          <h2 className="text-2xl">¿Con qué finalidad tratamos sus datos personales?</h2>
          <p className="max-w-[65ch] text-pretty">
            En <strong>{name}</strong> recabamos y tratamos su información personal con carácter
            general para gestionar la relación que mantenemos con Ud. siendo las principales
            finalidades que tenemos identificadas las siguientes:
          </p>
          <ul>
            <li className="list-disc marker:text-xl ml-6">
              <p className="max-w-[65ch] text-pretty">
                Gestión y contratación de los productos y servicios ofrecidos por nuestra empresa.
              </p>
            </li>
            <li className="list-disc marker:text-xl ml-6">
              <p className="max-w-[65ch] text-pretty">
                Canalizar las solicitudes de información, sugerencias y reclamaciones que nos pueda
                hacer llegar.
              </p>
            </li>
            <li className="list-disc marker:text-xl ml-6">
              <p className="max-w-[65ch] text-pretty">
                Mantenerle informado sobre eventos, ofertas, productos y servicios que puedan
                resultar de su interés a través de distintos canales de comunicación siempre y
                cuando Ud. haya prestado su consentimiento.
              </p>
            </li>
          </ul>
        </li>
        <li className="list-[square] ml-6 marker:text-2xl">
          <h2 className="text-2xl">¿Cómo recabamos su información?</h2>
          <p className="max-w-[65ch] text-pretty">
            Recabamos su información personal a través de diferentes medios, pero siempre será
            informado en el momento de la recogida mediante cláusulas informativas sobre el
            responsable del tratamiento, la finalidad y la base legal del mismo, los destinatarios
            de los datos y el periodo de conservación de su información, así como la forma en que
            puede ejercer los derechos que le asisten en materia de protección de datos.
          </p>
          <p className="max-w-[65ch] text-pretty">
            En general, la información personal que tratamos se limita a datos identificativos
            (nombre y apellidos, fecha de nacimiento, domicilio, DNI, teléfono y correo
            electrónico), servicios contratados y datos de pago y facturación.
          </p>
          <p className="max-w-[65ch] text-pretty">
            <strong>{name}</strong> utiliza redes sociales y esta es otra forma de llegar a usted.
            La información recogida a través de los mensajes y comunicaciones que publica puede
            contener información personal que se encuentra disponible online y accesible al público.
            Estas redes sociales cuentan con sus propias políticas de privacidad donde se explica
            cómo utilizan y comparten su información, por lo que <strong>{name}</strong> le
            recomienda que las consulte antes de hacer uso de estas para confirmar que está de
            acuerdo con la forma en que su información es recogida, tratada y compartida.
          </p>
        </li>
        <li className="list-[square] ml-6 marker:text-2xl">
          <h2 className="text-2xl">Responsabilidad del usuario</h2>
          <p className="max-w-[65ch] text-pretty">
            Al facilitarnos sus datos a través de canales electrónicos, el usuario garantiza que es
            mayor de 14 años y que los datos facilitados a <strong>{name}</strong> son verdaderos,
            exactos, completos y actualizados. A estos efectos, el usuario confirma que responde de
            la veracidad de los datos comunicados y que mantendrá convenientemente actualizada dicha
            información de modo que responda a su situación real, haciéndose responsable de los
            datos falsos e inexactos que pudiera proporcionar, así como de los daños y perjuicios,
            directos o indirectos, que pudieran derivarse.
          </p>
        </li>
        <li className="list-[square] ml-6 marker:text-2xl">
          <h2 className="text-2xl">¿Cuánto conservamos su información?</h2>
          <p className="max-w-[65ch] text-pretty">
            En <strong>{name}</strong> sólo conservamos su información por el periodo de tiempo
            necesario para cumplir con la finalidad para la que fue recogida, dar cumplimiento a las
            obligaciones legales que nos vienen impuestas y atender las posibles responsabilidades
            que pudieran derivar del cumplimiento de la finalidad por la que los datos fueron
            recabados.{' '}
          </p>
          <p className="max-w-[65ch] text-pretty">
            Si en algún momento hemos recogido sus datos para dirigirnos a usted como potencial
            usuario de nuestros servicios o dar respuesta a una solicitud de información realizada
            por su parte, dichos datos serán conservados por un máximo de 1 año desde su recogida,
            pasando a eliminarse transcurrido dicho plazo si no se ha formalizado una relación
            contractual o en el momento en que así nos lo solicite.
          </p>
          <p className="max-w-[65ch] text-pretty">
            En todo caso, y por regla general, mantendremos su información personal mientras exista
            una relación contractual que nos vincule o usted no ejerza su derecho de supresión y/o
            limitación del tratamiento, en cuyo caso, la información será bloqueada sin darle uso
            más allá de su conservación, mientras pueda ser necesaria para el ejercicio o defensa de
            reclamaciones o pudiera derivarse algún tipo de responsabilidad que tuviera que ser
            atendida.
          </p>
        </li>
        <li className="list-[square] ml-6 marker:text-2xl">
          <h2 className="text-2xl">¿A quién comunicamos sus datos?</h2>
          <p className="max-w-[65ch] text-pretty">
            En general, en <strong>{name}</strong> no compartimos su información personal, salvo
            aquellas cesiones que debemos realizar en base a obligaciones legales impuestas.
          </p>
          <p className="max-w-[65ch] text-pretty">
            Asimismo, su información personal estará a disposición de las Administraciones Públicas,
            Jueces y Tribunales, para la atención de posibles responsabilidades nacidas del
            tratamiento.
          </p>
        </li>
        <li className="list-[square] ml-6 marker:text-2xl">
          <h2 className="text-2xl">Transferencias internacionales de datos</h2>
          <p className="max-w-[65ch] text-pretty">
            No existen transferencias internacionales de sus datos a países fuera del Espacio
            Económico Europeo (EEE).
          </p>
        </li>
        <li className="list-[square] ml-6 marker:text-2xl">
          <h2 className="text-2xl">
            ¿Cuáles son sus derechos con relación al tratamiento de sus datos y cómo puede
            ejercerlos?
          </h2>
          <p className="max-w-[65ch] text-pretty">
            La normativa en materia de protección de datos permite que pueda ejercer sus derechos de
            acceso, rectificación, supresión y portabilidad de datos y oposición y limitación a su
            tratamiento, así como a no ser objeto de decisiones basadas únicamente en el tratamiento
            automatizado de sus datos, cuando proceda.
          </p>
          <p>Estos derechos se caracterizan por lo siguiente:</p>
          <ul>
            <li className="list-disc marker:text-xl ml-6">
              <p className="max-w-[65ch] text-pretty">
                Su ejercicio es gratuito, salvo que se trate de solicitudes manifiestamente
                infundadas o excesivas (p. ej., carácter repetitivo), en cuyo caso{' '}
                <strong>{name}</strong> podrá cobrar un canon proporcional a los costes
                administrativos soportados o negarse a actuar
              </p>
            </li>
            <li className="list-disc marker:text-xl ml-6">
              <p className="max-w-[65ch] text-pretty">
                Puede ejercer los derechos directamente o por medio de tu representante legal o
                voluntario.
              </p>
            </li>
            <li className="list-disc marker:text-xl ml-6">
              <p className="max-w-[65ch] text-pretty">
                Debemos responder a su solicitud en el plazo de un mes, aunque, si se tiene en
                cuenta la complejidad y número de solicitudes, se puede prorrogar el plazo en otros
                dos meses más.
              </p>
            </li>
            <li className="list-disc marker:text-xl ml-6">
              <p className="max-w-[65ch] text-pretty">
                Tenemos la obligación de informarle sobre los medios para ejercitar estos derechos,
                los cuales deben ser accesibles y sin poder denegarle el ejercicio del derecho por
                el solo motivo de optar por otro medio. Si la solicitud se presenta por medios
                electrónicos, la información se facilitará por estos medios cuando sea posible,
                salvo que nos solicite que sea de otro modo.
              </p>
            </li>
            <li className="list-disc marker:text-xl ml-6">
              <p className="max-w-[65ch] text-pretty">
                Si <strong>{name}</strong> no da curso a la solicitud, le informará, a más tardar en
                un mes, de las razones de su no actuación y la posibilidad de reclamar ante una
                Autoridad de Control.
              </p>
            </li>
          </ul>
          <p className="max-w-[65ch] text-pretty">
            A fin de facilitar su ejercicio, le facilitamos los enlaces al formulario de solicitud
            de cada uno de los derechos:
          </p>
          <ul>
            <li className="list-disc marker:text-xl ml-6">
              <a
                href="https://www.aepd.es/media/formularios/formulario-derecho-de-acceso.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
              >
                Formulario ejercicio del derecho de acceso
              </a>
            </li>
            <li className="list-disc marker:text-xl ml-6">
              <a
                href="https://www.aepd.es/media/formularios/formulario-derecho-de-rectificacion.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
              >
                Formulario de ejercicio del derecho de rectificación
              </a>
            </li>
            <li className="list-disc marker:text-xl ml-6">
              <a
                href="https://www.aepd.es/media/formularios/formulario-derecho-de-oposicion.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
              >
                Formulario de ejercicio del derecho de oposición
              </a>
            </li>
            <li className="list-disc marker:text-xl ml-6">
              <a
                href="https://www.aepd.es/media/formularios/formulario-derecho-de-supresion.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
              >
                Formulario de ejercicio del derecho de supresión (derecho “al olvido”)
              </a>
            </li>
            <li className="list-disc marker:text-xl ml-6">
              <a
                href="https://www.aepd.es/media/formularios/formulario-derecho-de-limitacion.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
              >
                Formulario de ejercicio del derecho a la limitación del tratamiento
              </a>
            </li>
            <li className="list-disc marker:text-xl ml-6">
              <a
                href="https://www.aepd.es/media/formularios/formulario-derecho-de-portabilidad.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
              >
                Formulario de ejercicios del derecho a la portabilidad
              </a>
            </li>
            <li className="list-disc marker:text-xl ml-6">
              <a
                href="https://www.aepd.es/media/formularios/formulario-derecho-de-oposicion-decisiones-automatizadas.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
              >
                Formulario de ejercicio a no ser objeto de decisiones individuales automatizadas
              </a>
            </li>
          </ul>
          <p className="max-w-[65ch] text-pretty">
            Para ejercer sus derechos <strong>{name}</strong> pone a su disposición los siguientes
            medios:
          </p>
          <ol>
            <li className="list-disc marker:text-xl ml-6">
              <p className="max-w-[65ch] text-pretty">
                Mediante solicitud escrita y firmada dirigida a <strong>{holder}</strong>, {email}.
                Ref. Ejercicio de Derechos LOPD.
              </p>
            </li>
            <li className="list-disc marker:text-xl ml-6">
              <p className="max-w-[65ch] text-pretty">
                Enviando formulario escaneado y firmado a la dirección de correo electrónico {email}{' '}
                indicando en el asunto Ejercicio de Derechos LOPD
              </p>
            </li>
          </ol>
          <p className="max-w-[65ch] text-pretty">
            En ambos casos, deberá acreditar su identidad acompañando fotocopia o en su caso, copia
            escaneada, de su DNI o documento equivalente para poder verificar que sólo damos
            respuesta al interesado o su representante legal, debiendo aportar en este caso
            documento acreditativo de la representación.
          </p>
          <p className="max-w-[65ch] text-pretty">
            Asimismo, y especialmente si considera que no ha obtenido satisfacción plena en el
            ejercicio de sus derechos, le informamos que podrá presentar una reclamación ante la
            autoridad nacional de control dirigiéndose a estos efectos a la Agencia Española de
            Protección de Datos, C/ Jorge Juan, 6 – 28001 Madrid.
          </p>
        </li>
        <li className="list-[square] ml-6 marker:text-2xl">
          <h2 className="text-2xl">¿Cómo protegemos su información</h2>
          <p className="max-w-[65ch] text-pretty">
            En <strong>{name}</strong> nos comprometemos a proteger su información personal.
          </p>
          <p className="max-w-[65ch] text-pretty">
            Utilizamos medidas, controles y procedimientos de carácter físico, organizativo y
            tecnológico, razonablemente fiables y efectivos, orientados a preservar la integridad y
            la seguridad de sus datos y garantizar su privacidad.
          </p>
          <p className="max-w-[65ch] text-pretty">
            Además, todo el personal con acceso a los datos personales ha sido formado y tiene
            conocimiento de sus obligaciones con relación a los tratamientos de sus datos
            personales.
          </p>
          <p className="max-w-[65ch] text-pretty">
            Todas estas medidas de seguridad son revisadas de forma periódica para garantizar su
            adecuación y efectividad.
          </p>
          <p className="max-w-[65ch] text-pretty">
            Sin embargo, la seguridad absoluta no se puede garantizar y no existe ningún sistema de
            seguridad que sea impenetrable por lo que, en el caso de cualquier información objeto de
            tratamiento y bajo nuestro control se viese comprometida como consecuencia de una brecha
            de seguridad, tomaremos las medidas adecuadas para investigar el incidente, notificarlo
            a la Autoridad de Control y, en su caso, a aquellos usuarios que se hubieran podido ver
            afectados para que tomen las medidas adecuadas.
          </p>
        </li>
      </ol>
    </section>
  );
}
