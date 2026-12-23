import type { ProjectsCatalogInput } from '../domain/projectsTypes';

export const PROJECTS_CATALOG_DATA: ProjectsCatalogInput = {
  contextLabel: '01 / Índice de Artefactos y Sistemas',
  atelierLabel: 'Víctor Auñón Atelier',
  headlinePrefix: 'Artefactos construidos con ',
  headlineEmphasis: 'propósito y paciencia',
  headlineSuffix: ': del experimento gráfico al sistema en producción.',
  leadCopy:
    'Una selección de herramientas, motores interactivos y arquitecturas desacopladas diseñadas con rigor técnico. Cada proyecto persigue tres invariables: fidelidad táctil a 60 FPS, soberanía del dato y longevidad del código fuente sin hipertrofia de dependencias.',
  filterTabs: [
    { id: 'all', label: 'Todos los artefactos', showTotalCount: true },
    { id: 'graphics', label: 'Sistemas y Gráficos Web', showTotalCount: false },
    { id: 'local-first', label: 'Local-First y Datos', showTotalCount: false },
    { id: 'open-source', label: 'Herramientas de Autor y Open Source', showTotalCount: false },
    { id: 'consulting', label: 'Consultoría y Encargo', showTotalCount: false },
  ],
  featuredProjects: [
    {
      id: 'kroma-engine',
      category: 'graphics',
      disciplineLabel: 'Gráficos de Alto Rendimiento',
      disciplineTone: 'secondary',
      stackLabel: 'Rust · WASM · WebGL',
      period: '2024 — Presente',
      status: { label: 'En producción', tone: 'secondary' },
      title: 'Kroma Engine — Pipeline de Render Híbrido Canvas 2D y WebGL',
      engineeringChallenge:
        'Renderizado continuo de más de 250.000 nodos vectoriales e interactividad táctil fluida sin caídas de frame ni saturación del recolector de basura.',
      architecturalSolution:
        'Desacoplamiento total del renderizado al hilo secundario mediante OffscreenCanvas y Web Workers. Cero dependencias externas; matemáticas vectoriales implementadas en Rust compilado a WebAssembly con memoria compartida.',
      actions: [
        {
          label: 'Ver arquitectura técnica',
          href: '/posts/seed-pipeline-render-canvas',
          variant: 'primary',
          external: false,
        },
        {
          label: 'Explorar demo interactiva',
          href: 'https://github.com/victoraunon',
          variant: 'secondary',
          external: true,
        },
        {
          label: 'Código fuente en GitHub',
          href: 'https://github.com/victoraunon',
          variant: 'muted',
          external: true,
        },
      ],
      visual: {
        kind: 'telemetry',
        title: 'Telemetría de Frames (60s Sostenidos)',
        highlightValue: '120.0 FPS',
        targetLabel: 'Meta 8.3ms',
        footerLeft: 'Hilo Secundario (Worker)',
        footerRight: 'Garbage Collection: 0ms',
      },
      metrics: [
        { value: '< 4.2ms', label: 'Latencia de interacción', tone: 'primary' },
        { value: '-64%', label: 'Uso de memoria vs DOM', tone: 'secondary' },
        { value: '120 FPS', label: 'Pantallas retina sostenidas', tone: 'neutral' },
      ],
    },
    {
      id: 'atelier-notes',
      category: 'local-first',
      disciplineLabel: 'Productividad y Arquitectura de Datos',
      disciplineTone: 'primary',
      stackLabel: 'SQLite · CRDTs · Web Crypto',
      period: '2023 — 2024',
      status: { label: 'Activo y Open Source', tone: 'secondary' },
      title: 'Atelier Notes — Entorno de Escritura y Pensamiento Local-First',
      engineeringChallenge:
        'Persistencia instantánea sin latencia de red, sincronización entre dispositivos peer-to-peer cifrada de extremo a extremo sin depender de servidores propietarios.',
      architecturalSolution:
        'Base de datos SQLite embebida en el navegador mediante Wasm y OPFS (Origin Private File System). Resolución determinista de conflictos mediante CRDTs ligeros y sincronización asíncrona a través de WebRTC.',
      actions: [
        {
          label: 'Leer ensayo de arquitectura',
          href: '/posts/seed-atelier-cms-local-first-sqlite-rust',
          variant: 'primary',
          external: false,
        },
        {
          label: 'Probar aplicación web',
          href: 'https://github.com/victoraunon',
          variant: 'secondary',
          external: true,
        },
        {
          label: 'Repositorio',
          href: 'https://github.com/victoraunon',
          variant: 'muted',
          external: true,
        },
      ],
      visual: {
        kind: 'editorial-image',
        imageSrc: '',
        imageAlt:
          'Interfaz minimalista de escritura local-first Atelier Notes sobre superficie de estudio oscura con tipografía ámbar',
        fallbackTitle: 'Atelier Notes · SQLite OPFS',
        badgeLeft: 'Local OPFS Persistence',
        badgeRight: 'E2EE Peer-to-Peer',
      },
      metrics: [
        { value: '18 ms', label: 'Arranque en frío (Wasm)', tone: 'primary' },
        { value: '0 Lock-in', label: 'SQLite y Markdown abierto', tone: 'secondary' },
        { value: '100%', label: 'Offline resiliente nativo', tone: 'neutral' },
      ],
    },
    {
      id: 'vectra-ui',
      category: 'graphics',
      disciplineLabel: 'Diseño de Sistemas y UI',
      disciplineTone: 'secondary',
      stackLabel: 'TypeScript · CSS Moderno · Web Animations API',
      period: '2024',
      status: { label: 'Adoptado por Startups', tone: 'primary' },
      title: 'Vectra UI — Sistema de Componentes Táctiles con Microfísica',
      engineeringChallenge:
        'Recuperar la sensación de peso, inercia y materialidad táctil del papel prensado en interfaces de navegación web sin comprometer la accesibilidad ni sobrecargar el runtime.',
      architecturalSolution:
        'Modelos de resortes físicos (spring physics) calculados analíticamente en CSS variables y Web Animations. Cero dependencias de librerías de animación pesadas. Peso total: 3.8 KB gzipped.',
      actions: [
        {
          label: 'Ver documentación interactiva',
          href: '/posts/seed-webs-con-peso-tactil',
          variant: 'primary',
          external: false,
        },
        {
          label: 'Ver catálogo de tokens',
          href: 'https://github.com/victoraunon',
          variant: 'muted',
          external: true,
        },
      ],
      visual: {
        kind: 'micro-interaction-sandbox',
        title: 'Demostración de Micro-Interacción',
        badge: 'Zero-Dep',
        caption:
          'Haz clic en los nodos para experimentar la respuesta de oscilación física sin JS adicional.',
        nodes: [
          {
            id: 'elastic-spring',
            label: 'Elastic Spring',
            description: 'Respuesta elástica con retorno amortiguado de baja inercia.',
            tone: 'surface',
          },
          {
            id: 'damped-motion',
            label: 'Damped Motion',
            description: 'Asentamiento sobrio sin rebote excesivo para superficies primarias.',
            tone: 'primary',
          },
          {
            id: 'inertial-snap',
            label: 'Inertial Snap',
            description: 'Encaje rotacional con peso táctil en controles discretos.',
            tone: 'secondary',
          },
        ],
      },
      metrics: [
        {
          value: '3.8 KB',
          previousValue: '45 KB',
          label: 'Tamaño total gzipped',
          tone: 'primary',
        },
        {
          value: '100/100',
          label: 'Lighthouse y accesibilidad completa',
          tone: 'secondary',
        },
      ],
    },
  ],
  workshopHeader: {
    eyebrow: '02 / Experimentos y Código Abierto',
    subtitle: 'El Taller de Pruebas',
    headline: 'Micro-herramientas de autor y shaders',
    description:
      'Utilidades de línea de comandos, shaders GLSL de prueba y pequeñas bibliotecas de código publicadas con licencia MIT.',
  },
  workshopTools: [
    {
      id: 'fast-canvas-recorder',
      category: 'open-source',
      stackBadge: 'Rust · WebCodecs',
      stars: 428,
      name: 'fast-canvas-recorder',
      description:
        'Biblioteca minimalista para capturar frames de Canvas y WebGL a WebM/MP4 sin congelar el hilo principal.',
      actionLabel: 'Ver repositorio MIT',
      href: 'https://github.com/victoraunon',
    },
    {
      id: 'minimal-crdt',
      category: 'open-source',
      stackBadge: 'TypeScript · CRDT',
      stars: 812,
      name: 'minimal-crdt',
      description:
        'Implementación didáctica de un State-based CRDT en menos de 200 líneas de TypeScript sin abstracciones innecesarias.',
      actionLabel: 'Ver código fuente',
      href: 'https://github.com/victoraunon',
    },
    {
      id: 'caustic-shader-glsl',
      category: 'open-source',
      stackBadge: 'GLSL · Shaders',
      stars: 340,
      name: 'caustic-shader-glsl',
      description:
        'Shader procedural de cáusticas de agua y dispersión lumínica etérea optimizado para teléfonos móviles.',
      actionLabel: 'Explorar en Shadertoy',
      href: 'https://www.shadertoy.com/',
    },
    {
      id: 'sqlite-opfs-starter',
      category: 'open-source',
      stackBadge: 'SQLite · Wasm OPFS',
      stars: 590,
      name: 'sqlite-opfs-starter',
      description:
        'Plantilla mínima para montar aplicaciones web con SQLite y persistencia local sin bundlers complejos.',
      actionLabel: 'Clonar boilerplate',
      href: 'https://github.com/victoraunon',
    },
  ],
  collaborationBridge: {
    contextLabel: 'Colaboración de Alto Impacto',
    availabilityLabel: 'Disponible para 1 nuevo proyecto',
    headline: '¿Tienes un producto que exige este nivel de rendimiento y rigor?',
    description:
      'Colaboro con fundadores y equipos técnicos que valoran la velocidad, la autonomía y la artesanía en el código. Desde auditorías de renderizado gráfico hasta el desarrollo integral de motores y prototipos fundacionales.',
    primaryCta: {
      label: 'Consultar servicios y modelos de trabajo',
      href: '/servicios',
      variant: 'primary',
      external: false,
    },
    secondaryCta: {
      label: 'Agendar llamada técnica de 20 min',
      href: '/contacto',
      variant: 'secondary',
      external: false,
    },
    trustFootnote: 'Trato directo de ingeniero a fundador · Acuerdo NDA previo',
  },
};
