import type { ServicesViewModel } from '../domain/servicesTypes';

export const SERVICES_CATALOG_BASE: ServicesViewModel = {
  contextLabel: 'Para Clientes & Fundadores — Oferta de Consultoría',
  referenceCode: 'Tarifario & Modalidades N° 03',
  headlinePrefix: 'Ingeniería artesanal para productos que ',
  headlineEmphasis: 'importan',
  headlineSuffix: '.',
  leadCopy:
    'Trabajo de forma directa con fundadores, CTOs y equipos de producto para diseñar arquitecturas sólidas, acelerar lanzamientos críticos y construir interfaces con rendimiento medible y criterio técnico duradero.',
  availability: {
    status: 'disponible',
    headline: 'Disponible para 1 nuevo proyecto',
    authorBadgeLabel: 'Disponible · 1 plaza abierta',
    responseGuarantee: '< 24h laborables',
    ndaGuarantee: 'Acuerdo NDA previo disponible',
  },
  pillars: [
    {
      id: 'trato-directo',
      icon: 'direct',
      title: 'Trato directo de ingeniero a fundador',
      description:
        'Sin intermediarios comerciales, gestores de cuenta ni traspasos a perfiles junior. Quien diseña la arquitectura con tu equipo es quien escribe y revisa el código.',
      closingTag: 'COMUNICACIÓN ASÍNCRONA & DIRECTA',
    },
    {
      id: 'codigo-duradero',
      icon: 'code',
      title: 'Código como activo duradero',
      description:
        'Arquitectura limpia, tipado estricto y pruebas automatizadas pensadas para que tu equipo interno herede y evolucione el sistema sin deuda oculta ni bloqueos.',
      closingTag: '100% PROPIEDAD INTELECTUAL',
    },
    {
      id: 'rendimiento-tactil',
      icon: 'performance',
      title: 'Rendimiento tangible & táctil',
      description:
        'Obsesión por el detalle visual, Core Web Vitals, tiempos de respuesta percibidos y accesibilidad real. Cada interacción se siente intencionada y veloz.',
      closingTag: 'MÉTRICAS VERIFICABLES EN PRODUCCIÓN',
    },
  ],
  modalitiesIntro:
    'Presupuestos cerrados tras una llamada de ajuste de 30 minutos. Sin sorpresas por horas facturables ni costes ocultos: sabes exactamente qué recibes, cuándo y bajo qué criterios de calidad.',
  modalities: [
    {
      id: 'auditoria-optimizacion',
      code: 'A',
      title: 'Auditoría & Optimización',
      summary:
        'Diagnóstico profundo de rendimiento, arquitectura frontend/full-stack y cuellos de botella en productos ya en producción.',
      featured: false,
      deliverables: [
        'Informe técnico priorizado por impacto de negocio',
        'Perfilado real de Core Web Vitals y bundle JS/CSS',
        'Plan de refactorización incremental sin frenar entregas',
        'Sesión de transferencia de 90 min con tu equipo técnico',
      ],
      ctaLabel: 'Solicitar Auditoría',
    },
    {
      id: 'sprint-arquitectura-prototipado',
      code: 'B',
      title: 'Sprint de Arquitectura & Prototipado',
      summary:
        'De idea validada o rediseño crítico a producto en producción en semanas, con bases técnicas y visuales listas para escalar.',
      featured: true,
      badgeLabel: 'Modalidad más demandada',
      deliverables: [
        'Arquitectura vertical limpia y sistema de diseño a medida',
        'Implementación end-to-end lista para producción',
        'Suite de pruebas críticas y verificación de accesibilidad',
        'Documentación de traspaso y 30 días de garantía',
      ],
      ctaLabel: 'Reservar Sprint de Arquitectura',
    },
    {
      id: 'acompanamiento-fractional',
      code: 'C',
      title: 'Acompañamiento Técnico & Fractional Lead',
      summary:
        'Dirección técnica senior continuada para equipos en crecimiento que necesitan criterio arquitectónico sin contratar un puesto a tiempo completo.',
      featured: false,
      deliverables: [
        'Revisiones semanales de arquitectura y Pull Requests clave',
        'Mentoría directa a ingenieros frontend y full-stack',
        'Definición de estándares, CI/CD y deuda técnica',
        'Disponibilidad directa para decisiones críticas de producto',
      ],
      ctaLabel: 'Consultar Disponibilidad',
    },
    {
      id: 'ai-partner-automatizacion',
      code: 'D',
      title: 'AI Partner & Automatización Pragmática',
      summary:
        'Integración real de flujos con IA y herramientas asistidas en tu producto o proceso de ingeniería, enfocada en retorno medible y control.',
      featured: false,
      deliverables: [
        'Auditoría de procesos con alto retorno de automatización',
        'Diseño de flujos y agentes con evaluación determinista',
        'Integración segura en tu stack con control de costes',
        'Capacitación práctica del equipo en flujos IA-first',
      ],
      ctaLabel: 'Solicitar AI Partner',
    },
  ],
  executionSteps: [
    {
      order: '01',
      title: 'Filtro de Ajuste',
      description:
        'Conversación técnica directa para entender objetivos de negocio, restricciones actuales y confirmar honestamente si soy la mejor opción.',
      metricLabel: 'DURACIÓN: 30 MINUTOS',
    },
    {
      order: '02',
      title: 'Propuesta Cerrada',
      description:
        'Documento claro con alcance exacto, entregables verificables, calendario de hitos y tarifa cerrada antes de escribir la primera línea.',
      metricLabel: 'PLAZO: 48 HORAS',
    },
    {
      order: '03',
      title: 'Ejecución & Demos',
      description:
        'Avances continuos en repositorio real con demos semanales navegables, comunicación asíncrona transparente y decisiones trazables.',
      metricLabel: 'CADENCIA: SEMANAL',
    },
    {
      order: '04',
      title: 'Entrega & Soporte',
      description:
        'Despliegue, documentación clara para tu equipo y periodo de garantía incluido para asegurar una transición sin fricciones.',
      metricLabel: 'GARANTÍA: 30 DÍAS',
    },
  ],
  fitGroups: [
    {
      tone: 'positive',
      title: 'Encajamos a la perfección si:',
      items: [
        'Valoras la calidad de ingeniería y el detalle visual como ventaja competitiva real.',
        'Buscas un interlocutor técnico senior que cuestione supuestos y proponga soluciones simples.',
        'Necesitas resultados verificables en producción sin la lentitud ni burocracia de una agencia.',
        'Prefieres comunicación directa, asíncrona y decisiones basadas en datos y arquitectura.',
      ],
    },
    {
      tone: 'negative',
      title: 'No soy tu opción ideal si:',
      items: [
        'Buscas el presupuesto más barato por hora o ejecución puramente mecánica sin criterio.',
        'Tu proyecto requiere una plantilla rápida de usar y tirar sin pruebas ni mantenimiento.',
        'Necesitas un equipo de 10 personas bajo un modelo tradicional de subcontratación.',
        'El proceso exige reuniones diarias constantes sin margen para trabajo técnico profundo.',
      ],
    },
  ],
  faqs: [
    {
      id: 'forma-de-pago',
      question: '¿Cómo funciona la forma de pago y la facturación?',
      answer:
        'Para proyectos cerrados se divide habitualmente en 50% al inicio para reservar ventana en agenda y 50% a la entrega validada (o por hitos quincenales en sprints largos). En acompañamiento mensual se factura a inicio de mes. Emito factura directa desde España (UE) en EUR, USD o Stablecoins.',
      defaultOpen: false,
    },
    {
      id: 'propiedad-intelectual',
      question: '¿Quién conserva la propiedad intelectual del código y el diseño?',
      answer:
        'El 100% de la propiedad intelectual del código fuente, arquitectura, documentación y activos producidos pasa a tu empresa en el momento del abono. Todo se desarrolla directamente sobre vuestros repositorios.',
      defaultOpen: false,
    },
    {
      id: 'integracion-equipos',
      question: '¿Cómo te integras con nuestro equipo interno y herramientas?',
      answer:
        'Me incorporo a vuestro flujo habitual (GitHub/GitLab, Linear/Jira, Slack/Discord) respetando convenciones de commits, PRs y revisiones. El objetivo es elevar la velocidad del equipo, nunca crear silos aislados.',
      defaultOpen: false,
    },
    {
      id: 'ampliaciones-alcance',
      question: '¿Qué ocurre si el alcance cambia durante el proyecto?',
      answer:
        'Los cambios son normales en productos vivos. Si aparece una necesidad fuera del alcance cerrado, evaluamos juntos si sustituye otra prioridad del sprint o se presupuesta como un bloque adicional transparente antes de ejecutarlo.',
      defaultOpen: false,
    },
    {
      id: 'enfoque-ai-partner',
      question: '¿En qué consiste exactamente el enfoque de AI Partner?',
      answer:
        'Huyo del humo y las demos frágiles. Identificamos flujos donde la IA aporta ahorro de tiempo o diferenciación real, construimos integraciones medibles con pruebas y límites de coste claros, y dejamos a tu equipo autónomo para operarlas.',
      defaultOpen: false,
    },
  ],
  contactProfile: {
    email: 'hola@victoraunon.com',
    bookingUrl: '/contact',
    bookingIsExternal: false,
    bookingCtaLabel: 'Agendar llamada de 20 min',
    administrativeNotes: [
      'Facturación directa en la UE',
      'Pagos en EUR / USD / Stablecoins',
      'Firma de NDA estándar',
    ],
    authorName: 'Víctor Auñón',
    authorRole: 'Ingeniero & Consultor Principal',
    authorQuote:
      '«Construyo software con el rigor de un taller de precisión: menos ruido, mejores decisiones y resultados que perduran.»',
    authorLocation: 'BASE: ESPAÑA (CET)',
    authorPortraitUrl: 'https://github.com/victor-aunon.png?size=200',
    authorInitials: 'VA',
  },
};
