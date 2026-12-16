import type { AboutViewModel } from '../domain/aboutTypes';

export const ABOUT_PROFILE_DATA: AboutViewModel = {
  hero: {
    sectionTracker: 'Sobre Mí · Filosofía & Oficio',
    atelierCode: 'ATELIER N° 01',
    headlinePrefix: 'De la simulación de motores al software web con ',
    headlineEmphasis: 'criterio de ingeniería',
    headlineSuffix: ' y oficio.',
    bioParagraphs: [
      'Entré en el desarrollo web profesional en 2023, después de terminar un doctorado en Ingeniería Mecánica en la Universitat Politècnica de València (UPV). Durante la tesis pasé años entre código de simulación en C++, datos en Python y modelos de motores para proyectos europeos con Renault, pero a mitad de camino ya tenía claro que no quería quedarme en la academia escribiendo papers: mi objetivo era desarrollar producto y meterme en el barro del código.',
      'Hoy trabajo como Senior FullStack Developer con foco en TypeScript, React, Next.js y Node.js, y dedico buena parte de mi tiempo a diseñar sistemas de desarrollo con IA: inferencia local, routing de modelos según la tarea y arneses de validación. Me importa la arquitectura que aguanta el paso del tiempo: migraciones limpias, interfaces rápidas en flujos complejos y pruebas automáticas que te dejan desplegar tranquilo.',
      'Desde Valencia compagino mi trabajo en producto con encargos puntuales y este espacio, donde documento lo que pruebo en arquitectura frontend, inferencia local, routing de modelos y flujos de trabajo con IA.',
    ],
    availabilityLabel: 'Disponible para consultoría técnica selectiva',
    locationLabel: 'Valencia, España · UTC+1',
    portrait: {
      src: '/images/aboutme/recorte_cuadrado_lavanda.jpg',
      alt: 'Retrato de Víctor Auñón',
      monogram: 'VA / 2026',
      caption: 'Víctor Auñón — Valencia',
    },
  },
  manifesto: {
    eyebrow: 'Fundamentos Intransferibles',
    title: 'El Manifiesto del Taller',
    lead: 'Cuatro criterios técnicos que aplico cuando diseño, refactorizo o audito un proyecto en producción.',
    principles: [
      {
        id: 'architecture-clarity',
        numeral: 'I',
        codeLabel: 'ARCHITECTURE & CLARITY',
        title: 'Código que se entiende dentro de un año',
        description:
          'Escribo software pensando en quien tendrá que mantenerlo cuando nadie recuerde por qué se tomó una decisión. Prefiero módulos pequeños, contratos claros con TypeScript estricto y pocas capas de indirección antes que abstracciones vistosas que solo estorban al depurar.',
        footerLeft: 'TypeScript estricto',
        footerRight: 'Arquitectura modular',
      },
      {
        id: 'testing-reliability',
        numeral: 'II',
        codeLabel: 'TESTING & RELIABILITY',
        title: 'Pruebas antes que fe',
        description:
          'El testing (desde TDD en lógica de dominio hasta pruebas de integración y E2E) es la red que te permite refactorizar sin miedo. Cuando heredas o migras una plataforma en producción, una buena batería de tests vale más que cualquier documento de intenciones.',
        footerLeft: 'TDD & CI/CD',
        footerRight: 'Despliegues predecibles',
      },
      {
        id: 'performance-ux',
        numeral: 'III',
        codeLabel: 'PERFORMANCE & UX',
        title: 'Rendimiento medible en flujos reales',
        description:
          'Una interfaz bien hecha responde rápido incluso cuando maneja formularios densos, paneles financieros o estados complejos. Migrar un bundler lento, recortar bundle innecesario o cuidar la accesibilidad de cada componente se nota tanto en el usuario como en el ritmo del equipo.',
        footerLeft: 'Web Vitals & accesibilidad',
        footerRight: 'Respuesta inmediata',
      },
      {
        id: 'criterion-tooling',
        numeral: 'IV',
        codeLabel: 'AI & ENGINEERING HARNESS',
        title: 'IA con arnés y criterio propio',
        description:
          'La IA sirve para ir más rápido solo si montas un arnés confiable a su alrededor: routing de modelos según complejidad, inferencia local cuando toca controlar coste o privacidad y puertas de calidad automáticas. La herramienta ejecuta, pero el criterio técnico y la responsabilidad sobre cada cambio siguen siendo nuestros.',
        footerLeft: 'Inferencia local & routing',
        footerRight: 'Arnés verificable',
      },
    ],
  },
  timeline: {
    eyebrow: 'Recorrido Profesional',
    title: 'Trayectoria & Hitos de Ingeniería',
    lead: 'Del cálculo numérico y la investigación de motores en la UPV al desarrollo de plataformas web en producción.',
    milestones: [
      {
        id: 'sngular-fundsdlt',
        roleAndOrganization: 'Sngular — Senior FullStack Developer',
        period: 'Marzo 2026 — Presente',
        contextLabel: 'Valencia · Proyecto FundsDLT (Fintech Internacional)',
        paragraphs: [
          'En el proyecto fintech FundsDLT trabajo como Senior Frontend Developer en la plataforma web para gestión institucional de cuentas y fondos con React y TypeScript.',
          'Mi foco está en construir una arquitectura de interfaz modular y mantenible para flujos operativos complejos, apoyándome también en flujos de desarrollo asistidos por IA (routing de modelos y validación automática) para mantener ritmo sin rebajar el nivel de calidad que exige el sector financiero.',
        ],
        tags: ['React', 'TypeScript', 'Arquitectura Frontend', 'Fintech', 'AI Workflows'],
        markerTone: 'current',
      },
      {
        id: 'sincrolab',
        roleAndOrganization: 'Sincrolab — Full Stack Web Developer & Frontend Developer',
        period: 'Marzo 2023 — Marzo 2026',
        contextLabel: 'Madrid · 3 años y 1 mes en producto digital',
        paragraphs: [
          'Fue el salto que llevaba tiempo buscando: dejar atrás los papers de investigación para desarrollar producto real y meterme en el barro del código en producción. Entré en marzo de 2023 como Frontend Developer y en abril de 2024 pasé a Full Stack Web Developer sobre React y Node.js.',
          'Unifiqué varias aplicaciones en un monorepo para compartir componentes, migré el proyecto de CRA a Vite, extendí TypeScript y los tests unitarios por la plataforma, integré servicios clave en backend (Stripe, Calendar, HubSpot y MOXO) y di soporte técnico directo al equipo de atención al cliente.',
        ],
        tags: ['React', 'Node.js', 'TypeScript', 'Vite', 'Redux', 'Stripe'],
        markerTone: 'recent',
      },
      {
        id: 'self-employed-web',
        roleAndOrganization: 'Desarrollador Web Independiente',
        period: 'Agosto 2018 — Diciembre 2022',
        contextLabel: 'Valencia · Proyectos propios, encargos comerciales y self-hosting',
        paragraphs: [
          'Mientras avanzaba con el doctorado convertí el desarrollo web en mi segunda ocupación. Construí webs comerciales con HTML, CSS, JavaScript y Webpack, módulos reutilizables en JS (como InstaFeed JS) y aplicaciones con React, Next.js (SSR), TypeScript, Tailwind CSS y Firebase.',
          'En paralelo mantuve Python para scripting y backtesting de estrategias, monté máquinas virtuales en Azure para alojar mis proyectos y automatizaba calidad y despliegue con ESLint, Jest, Cypress y GitHub Actions.',
        ],
        tags: ['Next.js', 'React', 'TypeScript', 'Python', 'Cypress', 'Azure'],
        markerTone: 'past',
      },
      {
        id: 'upv-phd-research',
        roleAndOrganization:
          'Universitat Politècnica de València (UPV) — Investigador & PhD Ingeniería Mecánica',
        period: 'Octubre 2016 — Septiembre 2021',
        contextLabel: 'Valencia · Proyectos europeos con Renault SA y formación 2008 — 2021',
        paragraphs: [
          'Participé cinco años como investigador y doctorando en proyectos europeos con Renault SA (DIEPER, VEMOD y ULCGE) sobre modelado 1D, optimización térmica y reducción de emisiones. Programé código de simulación en C++ en equipo, modelos de control en Simulink y visualización de datos en Python, además de impartir prácticas de laboratorio.',
          'Cursé toda mi formación en la UPV: Doctorado en Ingeniería Mecánica (2017–2021), Máster en Motores de Combustión Interna Alternativos (2016–2018), Máster (2012–2016) y Grado en Ingeniería Mecánica (2008–2011), con cuatro publicaciones científicas en revistas internacionales.',
        ],
        tags: ['C++', 'Python', 'Simulación 1D', 'Simulink', 'PhD UPV'],
        markerTone: 'origin',
      },
    ],
  },
  toolbox: {
    eyebrow: 'Inventario de Taller',
    title: 'Caja de Herramientas & Materiales',
    lead: 'El stack con el que trabajo a diario en producción, elegido por estabilidad, tipado y facilidad de mantenimiento.',
    shelves: [
      {
        id: 'frontend-interfaces',
        title: 'Frontend & Interfaces',
        iconKey: 'layers',
        tone: 'primary',
        items: [
          {
            index: '01',
            name: 'TypeScript Estricto',
            note: 'Contratos claros en todo el código sin any sueltos',
          },
          {
            index: '02',
            name: 'React & Next.js',
            note: 'SSR, Server Components e interfaces modulares',
          },
          {
            index: '03',
            name: 'Vite & Monorepos',
            note: 'Builds rápidos y librerías compartidas entre apps',
          },
          {
            index: '04',
            name: 'Tailwind CSS & shadcn/ui',
            note: 'Componentes accesibles y sistemas de diseño a medida',
          },
        ],
        priorityNote: 'Prioridad: Claridad, accesibilidad y velocidad',
      },
      {
        id: 'backend-data-infra',
        title: 'IA, Backend & Infra',
        iconKey: 'database',
        tone: 'secondary',
        items: [
          {
            index: '01',
            name: 'Inferencia Local de Modelos',
            note: 'Ejecución en local con control de latencia, coste y privacidad',
          },
          {
            index: '02',
            name: 'Routing de Modelos & Agentes',
            note: 'Selección del modelo adecuado por tarea, MCP y arneses reproducibles',
          },
          {
            index: '03',
            name: 'Node.js, GraphQL & REST',
            note: 'Servicios tipados, contratos predecibles e integraciones externas',
          },
          {
            index: '04',
            name: 'Docker & Infraestructura Propia',
            note: 'Contenedores, entornos reproducibles y despliegue self-hosted',
          },
        ],
        priorityNote: 'Prioridad: Control local, routing eficiente y reproducibilidad',
      },
      {
        id: 'quality-testing-craft',
        title: 'Calidad, Testing & Oficio',
        iconKey: 'compass',
        tone: 'tertiary',
        items: [
          {
            index: '01',
            name: 'Test-Driven Development',
            note: 'Tests unitarios, de integración y E2E como red real',
          },
          {
            index: '02',
            name: 'Clean Architecture & SOLID',
            note: 'Separación clara entre dominio, aplicación e infra',
          },
          {
            index: '03',
            name: 'CI/CD & GitHub Actions',
            note: 'Validación automática en cada cambio antes de publicar',
          },
          {
            index: '04',
            name: 'Idiomas & Comunicación',
            note: 'Español y catalán nativos, inglés profesional completo',
          },
        ],
        priorityNote: 'Prioridad: Código auditable y mantenible',
      },
    ],
  },
  bridge: {
    clientsCard: {
      id: 'bridge-clients',
      eyebrow: 'Servicios & Consultoría',
      title: 'Para Fundadores y Equipos de Producto',
      description:
        'Colaboro con equipos que necesitan poner orden en su frontend, abordar migraciones técnicas sin frenar la operativa o implantar flujos de desarrollo con IA con criterio y garantías.',
      highlights: [
        'Migraciones técnicas (CRA a Vite, monorepos, tipado estricto)',
        'Arquitectura frontend modular y optimización de rendimiento web',
        'Flujos con IA en equipo: routing de modelos, inferencia local y arneses de calidad',
      ],
      tone: 'primary',
      primaryAction: {
        label: 'Ver servicios y cómo trabajo',
        href: '/servicios',
        external: false,
      },
    },
    communityCard: {
      id: 'bridge-community',
      eyebrow: 'Comunidad & Perfiles',
      title: 'Para Desarrolladores y Trayectoria',
      description:
        'Comparto mis proyectos, experimentos y notas técnicas en abierto. Si quieres revisar cómo estructuro el código o conectar por trayectoria profesional, aquí tienes mis perfiles directos.',
      highlights: [
        'Repositorios públicos y proyectos web en GitHub (victor-aunon)',
        'Historial completo, certificaciones y publicaciones en LinkedIn',
        'Artículos sobre arquitectura, inferencia local, routing de modelos y flujos con IA',
      ],
      tone: 'secondary',
      primaryAction: {
        label: 'Explorar repositorios en GitHub',
        href: 'https://github.com/victor-aunon',
        external: true,
      },
      secondaryAction: {
        label: 'Ver perfil en LinkedIn',
        href: 'https://www.linkedin.com/in/angelaunon/?locale=es-ES',
        external: true,
      },
    },
  },
};
