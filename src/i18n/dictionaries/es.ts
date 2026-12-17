import type { Dictionary } from '../types';

export const esDictionary: Dictionary = {
  common: {
    siteName: 'Víctor Auñón',
    authorPhotoAlt: 'Fotografía de Víctor Auñón',
    skipToContent: 'Saltar al contenido',
    languageSwitcherLabel: 'Selector de idioma',
    switchToEs: 'Cambiar idioma a Español',
    switchToEn: 'Cambiar idioma a Inglés',
    minutesRead: 'min de lectura',
    readMore: 'Leer artículo',
    backToHome: 'Volver al inicio',
  },
  nav: {
    ariaLabel: 'Navegación principal',
    openMenuAria: 'Abrir menú de navegación',
    articles: 'Artículos',
    projects: 'Proyectos',
    services: 'Para clientes/Servicios',
    about: 'Sobre mí',
    contactCta: 'Trabajemos juntos',
  },
  footer: {
    tagline: 'Arquitectura de software, artesanía digital e IA aplicada a producto.',
    ariaLabel: 'Enlaces del pie de página',
    archive: 'Archivo',
    about: 'Sobre mí',
    legal: 'Aviso legal',
    privacy: 'Política de privacidad',
    cookies: 'Política de cookies',
    colophon: 'Alojado de forma sobria y ligera en mi propia nube del taller.',
    linkedinLocale: 'es-ES',
  },
  cookiesBanner: {
    message:
      'Utilizamos una cookie técnica esencial y, solo si lo aceptas, cookies de Disqus para comentarios. Nuestra analítica (Umami) no usa cookies.',
    policyLink: 'Política de cookies',
    accept: 'Aceptar',
    reject: 'Rechazar',
  },
  home: {
    heroEyebrow: 'Cuaderno de taller · Ingeniería & Producto',
    heroTitleStart: 'Arquitectura de software con ',
    heroTitleEmphasis: 'peso táctil',
    heroTitleEnd: ' y criterio artesanal.',
    heroSubtitle:
      'Notas de campo sobre sistemas frontend, TypeScript, React, Next.js e inferencia local de modelos de IA. Menos ruido, más fundamentos.',
    filterAriaLabel: 'Filtrar artículos por categoría',
    filterAll: 'Todos',
    filterTutorials: 'Tutoriales',
    filterProjects: 'Proyectos',
    filterOpinion: 'Opinión',
    emptyCategory: 'Aún no hay publicaciones en esta categoría.',
    sectionTutorials: {
      index: '01',
      title: 'Tutoriales y guías de campo',
      subtitle: 'Arquitectura, patrones y decisiones técnicas explicadas desde la práctica.',
    },
    sectionProjects: {
      index: '02',
      title: 'Proyectos y artefactos de taller',
      subtitle: 'Experimentos, herramientas y productos construidos con obsesión por el detalle.',
      ctaLabel: 'Ver todos los proyectos',
    },
    sectionOpinion: {
      index: '03',
      title: 'Ensayos y opinión',
      subtitle: 'Reflexiones sin prisa sobre el oficio de desarrollar software independiente.',
    },
    servicesShowcase: {
      eyebrow: 'Servicios y consultoría',
      title: '¿Construimos algo sólido juntos?',
      description:
        'Acompaño a equipos de producto en arquitectura frontend, auditorías de rendimiento y desarrollo de aplicaciones web de alta exigencia.',
      ctaLabel: 'Explorar servicios y tarifas',
      cards: [
        {
          number: '01',
          title: 'Arquitectura Frontend',
          description:
            'Diseño modular, límites claros y migraciones seguras hacia React 19 y Next.js.',
        },
        {
          number: '02',
          title: 'Sistemas de Diseño',
          description:
            'Librerías de componentes accesibles, tokens semánticos y micro-interacciones fluidas.',
        },
        {
          number: '03',
          title: 'IA aplicada a producto',
          description:
            'Routing de modelos, inferencia local y flujos asistidos con control real de costes.',
        },
      ],
    },
    dispatch: {
      eyebrow: 'Despacho periódico',
      title: 'Recibe las nuevas notas de taller',
      description:
        'Un envío ocasional cuando haya algo que merezca la pena leer. Sin spam ni algoritmos.',
      placeholder: 'tu@correo.com',
      submit: 'Suscribirme',
      successMessage: '¡Apuntado! Gracias por sumarte al despacho.',
      invalidEmail: 'Introduce una dirección de correo válida.',
    },
  },
  postsArchive: {
    title: 'Archivo de artículos',
    eyebrow: 'Índice completo',
    description: 'Todos los artículos, tutoriales y notas técnicas publicados en el cuaderno.',
    searchPlaceholder: 'Buscar por título, tema o etiqueta…',
    noResults: 'No se encontraron artículos que coincidan con tu búsqueda.',
    popularTags: 'Etiquetas populares',
  },
  postDetail: {
    tocTitle: 'En este artículo',
    shareLabel: 'Compartir',
    copyLink: 'Copiar enlace',
    copiedLink: 'Enlace copiado',
    fallbackNotice: 'Este artículo está disponible actualmente solo en español.',
    recommendedTitle: 'Lecturas recomendadas',
    recommendedSubtitle: 'Otras notas relacionadas del cuaderno de taller.',
    consultancyEyebrow: 'Consultoría & Arquitectura',
    consultancyTitle: '¿Necesitas aplicar estas ideas en tu equipo?',
    consultancyDescription:
      'Trabajo codo con codo con equipos de ingeniería para diseñar arquitecturas sostenibles y desbloquear cuellos de botella críticos.',
    consultancyCta: 'Ver modalidades de colaboración',
    repositoryLabel: 'Repositorio',
    viewRepository: 'Ver código fuente',
    fieldNoteLabel: 'Nota de campo',
    copyCode: 'Copiar',
    copiedCode: 'Copiado',
    notFoundTitle: 'Artículo no encontrado',
    notFoundDescription:
      'El artículo que buscas no existe o ha cambiado de dirección en el cuaderno.',
    notFoundCta: 'Volver al archivo',
  },
  projectsPage: {
    metaTitle: 'Víctor Auñón — Proyectos y artefactos de taller',
    metaDescription:
      'Selección de proyectos, arquitecturas frontend, sistemas de diseño y herramientas de taller desarrolladas por Víctor Auñón.',
    filterAriaLabel: 'Filtrar proyectos por disciplina',
    filterAll: 'Todos',
    filterArchitecture: 'Arquitectura',
    filterDesignSystems: 'Design Systems',
    filterTooling: 'Tooling',
    featuredHeading: 'Proyectos destacados',
    workshopHeading: 'Herramientas de taller',
    workshopSubtitle: 'Utilidades pequeñas, librerías y experimentos abiertos.',
    liveDemo: 'Demo en vivo',
    viewRepo: 'Repositorio',
    readCaseStudy: 'Leer caso de estudio',
    errorTitle: 'No se pudo cargar el catálogo de proyectos',
    errorDescription: 'Ha ocurrido un problema al recuperar los proyectos del taller.',
    errorRetry: 'Reintentar',
  },
  servicesPage: {
    metaTitle: 'Víctor Auñón — Servicios y consultoría',
    metaDescription:
      'Consultoría en arquitectura frontend, sistemas de diseño, auditorías de rendimiento e ingeniería de producto con Víctor Auñón.',
    modalitiesHeading: 'Modalidades de colaboración',
    methodologyHeading: 'Metodología de ejecución',
    fitHeading: 'Encaje de proyecto',
    fitForYou: 'Encaja especialmente bien si…',
    fitNotForYou: 'Probablemente no es para ti si…',
    faqHeading: 'Preguntas frecuentes',
    errorTitle: 'No se pudo cargar la página de servicios',
    errorDescription: 'Ha ocurrido un problema al recuperar la información de servicios.',
    errorRetry: 'Reintentar',
  },
  aboutPage: {
    metaTitle: 'Víctor Auñón — Sobre mí y trayectoria',
    metaDescription:
      'Trayectoria, principios de ingeniería y stack técnico de Víctor Auñón: de doctor en Ingeniería Mecánica en la UPV a Senior FullStack Developer especializado en TypeScript, React, Next.js e IA.',
    errorTitle: 'No se pudo cargar la biografía',
    errorDescription: 'Ha ocurrido un problema al recuperar la trayectoria y el perfil.',
    errorRetry: 'Reintentar',
  },
  contactPage: {
    metaTitle: 'Víctor Auñón — Contacto',
    metaDescription:
      'Contacta con Víctor Auñón para consultoría de arquitectura frontend, proyectos web o colaboraciones técnicas.',
    eyebrow: 'Contacto directo',
    title: 'Hablemos de tu proyecto',
    subtitle:
      'Cuéntame qué estás construyendo, qué reto técnico tienes delante o cómo puedo ayudar a tu equipo.',
    topicLabel: 'Tipo de consulta',
    topics: {
      architecture: 'Arquitectura',
      consulting: 'Consultoría',
      product: 'Producto',
      general: 'General',
    },
    nameLabel: 'Nombre',
    namePlaceholder: 'Tu nombre',
    emailLabel: 'Correo electrónico',
    emailPlaceholder: 'tu@correo.com',
    messageLabel: 'Mensaje',
    messagePlaceholder: 'Contexto del proyecto, plazos aproximados y objetivos…',
    privacyPrefix: 'He leído y acepto la',
    privacyLinkLabel: 'Política de privacidad',
    submit: 'Enviar mensaje',
    sending: 'Enviando…',
    successTitle: 'Mensaje recibido',
    successMessage:
      'Gracias por escribir. Revisaré tu mensaje personalmente y te responderé lo antes posible.',
    sendAnother: 'Enviar otra consulta',
    errorMessage: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme por correo.',
    rateLimitedMessage:
      'Demasiados envíos en poco tiempo. Espera unos minutos antes de volver a intentarlo.',
    validationErrors: {
      name: 'Introduce tu nombre (al menos 2 caracteres).',
      email: 'Introduce una dirección de correo electrónico válida.',
      message: 'Cuéntame un poco más de contexto (al menos 10 caracteres).',
      privacy: 'Debes aceptar la política de privacidad para enviar el mensaje.',
    },
    asideTitle: 'Canales directos de comunicación',
    asideDescription:
      'Si prefieres escribir sin intermediarios o agendar una primera conversación de encaje técnico, aquí tienes mis canales directos.',
    responseSla: 'Respuesta personal en menos de 24–48 h laborables',
    locationLabel: 'Valencia, España · Remoto (CET)',
    directEmailLabel: 'Correo directo',
    whatsappLabel: 'WhatsApp profesional',
    whatsappBadge: 'Mensaje directo',
    whatsappPrefill: 'Hola Víctor, te escribo desde victoraunon.com para comentar un proyecto.',
    bookingCtaLabel: 'Reservar llamada de diagnóstico',
    errorTitle: 'No se pudo cargar la página de contacto',
    errorDescription:
      'Ha ocurrido un problema al preparar el formulario. Puedes reintentar la carga o escribirme directamente a hola@victoraunon.com.',
    errorRetry: 'Reintentar',
  },
  legalPage: {
    metaTitle: 'Víctor Auñón — Aviso legal',
    metaDescription: 'Aviso legal y condiciones de uso de victoraunon.com.',
    title: 'Aviso legal',
    updatedLabel: 'Última actualización: 2026',
    sections: [
      {
        heading: '1. Datos identificativos',
        paragraphs: [
          'En cumplimiento del deber de información recogido en el artículo 10 de la Ley 34/2002 (LSSI-CE), se informa que este sitio web es titularidad de Angel Auñón García (Víctor Auñón), con dominio victoraunon.com y correo de contacto hola@victoraunon.com.',
        ],
      },
      {
        heading: '2. Propiedad intelectual',
        paragraphs: [
          'Todos los textos, diseños, código de ejemplo y recursos editoriales publicados en este sitio web pertenecen a su titular o cuentan con licencia expresa, salvo que se indique lo contrario en los repositorios públicos vinculados.',
        ],
      },
      {
        heading: '3. Responsabilidad',
        paragraphs: [
          'Los artículos y tutoriales tienen carácter informativo y educativo. El titular no se hace responsable de los daños derivados del uso indebido de los ejemplos publicados.',
        ],
      },
    ],
  },
  privacyPage: {
    metaTitle: 'Víctor Auñón — Política de privacidad',
    metaDescription: 'Política de privacidad y protección de datos de victoraunon.com.',
    title: 'Política de privacidad',
    updatedLabel: 'Última actualización: 2026',
    sections: [
      {
        heading: '1. Responsable del tratamiento',
        paragraphs: [
          'Responsable: Angel Auñón García (Víctor Auñón). Correo de contacto: hola@victoraunon.com.',
        ],
      },
      {
        heading: '2. Finalidad y legitimación',
        paragraphs: [
          'Los datos enviados a través del formulario de contacto se utilizan exclusivamente para responder a tu consulta, basados en tu consentimiento expreso al enviar el mensaje.',
        ],
      },
      {
        heading: '3. Derechos del usuario',
        paragraphs: [
          'Puedes ejercer tus derechos de acceso, rectificación, supresión y oposición escribiendo a hola@victoraunon.com.',
        ],
      },
    ],
  },
  cookiesPage: {
    metaTitle: 'Víctor Auñón — Política de cookies',
    metaDescription: 'Información detallada sobre las cookies utilizadas en victoraunon.com.',
    title: 'Política de cookies',
    intro:
      'Este sitio utiliza una cookie técnica esencial y, solo bajo tu consentimiento, cookies de terceros de Disqus para los comentarios. La analítica (Umami) funciona sin cookies.',
    tableHeaders: {
      name: 'Nombre',
      provider: 'Proveedor',
      purpose: 'Finalidad',
      expiry: 'Duración',
    },
    manageHeading: 'Gestión de preferencias',
    manageDescription:
      'Puedes aceptar, rechazar o eliminar las cookies en cualquier momento desde la configuración de tu navegador.',
  },
};
