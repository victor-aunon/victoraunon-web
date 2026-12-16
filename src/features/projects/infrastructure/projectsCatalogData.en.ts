import type { ProjectsCatalogInput } from '../domain/projectsTypes';

export const PROJECTS_CATALOG_DATA_EN: ProjectsCatalogInput = {
  contextLabel: '01 / Index of Artifacts & Systems',
  atelierLabel: 'Víctor Auñón Atelier',
  headlinePrefix: 'Artifacts crafted with ',
  headlineEmphasis: 'purpose and patience',
  headlineSuffix: ': from graphic experiment to production system.',
  leadCopy:
    'A curated selection of tools, interactive engines, and decoupled architectures designed with engineering rigor. Every project pursues three invariants: tactile 60 FPS fidelity, data sovereignty, and long-lived source code without dependency bloat.',
  filterTabs: [
    { id: 'all', label: 'All artifacts', showTotalCount: true },
    { id: 'graphics', label: 'Web Graphics & Systems', showTotalCount: false },
    { id: 'local-first', label: 'Local-First & Data', showTotalCount: false },
    { id: 'open-source', label: 'Authoring Tools & Open Source', showTotalCount: false },
    { id: 'consulting', label: 'Consultancy & Commissions', showTotalCount: false },
  ],
  featuredProjects: [
    {
      id: 'kroma-engine',
      category: 'graphics',
      disciplineLabel: 'High-Performance Graphics',
      disciplineTone: 'secondary',
      stackLabel: 'Rust · WASM · WebGL',
      period: '2024 — Present',
      status: { label: 'In production', tone: 'secondary' },
      title: 'Kroma Engine — Hybrid Canvas 2D & WebGL Render Pipeline',
      engineeringChallenge:
        'Continuous rendering of 250,000+ vector nodes and fluid tactile interactivity without frame drops or garbage collector spikes.',
      architecturalSolution:
        'Full rendering offloaded to a worker thread via OffscreenCanvas and Web Workers. Zero external dependencies; vector math written in Rust compiled to WebAssembly with shared memory.',
      actions: [
        {
          label: 'View technical architecture',
          href: '/en/posts/seed-pipeline-render-canvas',
          variant: 'primary',
          external: false,
        },
        {
          label: 'Explore interactive demo',
          href: 'https://github.com/victoraunon',
          variant: 'secondary',
          external: true,
        },
        {
          label: 'Source code on GitHub',
          href: 'https://github.com/victoraunon',
          variant: 'muted',
          external: true,
        },
      ],
      visual: {
        kind: 'telemetry',
        title: 'Frame Telemetry (60s Sustained)',
        highlightValue: '120.0 FPS',
        targetLabel: 'Target 8.3ms',
        footerLeft: 'Worker Thread',
        footerRight: 'Garbage Collection: 0ms',
      },
      metrics: [
        { value: '< 4.2ms', label: 'Interaction latency', tone: 'primary' },
        { value: '-64%', label: 'Memory usage vs DOM', tone: 'secondary' },
        { value: '120 FPS', label: 'Sustained on Retina displays', tone: 'neutral' },
      ],
    },
    {
      id: 'atelier-notes',
      category: 'local-first',
      disciplineLabel: 'Productivity & Data Architecture',
      disciplineTone: 'primary',
      stackLabel: 'SQLite · CRDTs · Web Crypto',
      period: '2023 — 2024',
      status: { label: 'Active & Open Source', tone: 'secondary' },
      title: 'Atelier Notes — Local-First Writing & Thinking Environment',
      engineeringChallenge:
        'Instant persistence with zero network latency and end-to-end encrypted peer-to-peer sync across devices without relying on proprietary servers.',
      architecturalSolution:
        'Embedded SQLite in the browser via Wasm and OPFS (Origin Private File System). Deterministic conflict resolution with lightweight CRDTs and asynchronous sync over WebRTC.',
      actions: [
        {
          label: 'Read architecture essay',
          href: '/en/posts/seed-atelier-cms-local-first-sqlite-rust',
          variant: 'primary',
          external: false,
        },
        {
          label: 'Try web app',
          href: 'https://github.com/victoraunon',
          variant: 'secondary',
          external: true,
        },
        {
          label: 'Repository',
          href: 'https://github.com/victoraunon',
          variant: 'muted',
          external: true,
        },
      ],
      visual: {
        kind: 'editorial-image',
        imageSrc: '',
        imageAlt:
          'Minimalist local-first writing interface Atelier Notes on a dark studio surface with amber typography',
        fallbackTitle: 'Atelier Notes · SQLite OPFS',
        badgeLeft: 'Local OPFS Persistence',
        badgeRight: 'E2EE Peer-to-Peer',
      },
      metrics: [
        { value: '18 ms', label: 'Cold start (Wasm)', tone: 'primary' },
        { value: '0 Lock-in', label: 'Open SQLite & Markdown', tone: 'secondary' },
        { value: '100%', label: 'Native offline resilience', tone: 'neutral' },
      ],
    },
    {
      id: 'vectra-ui',
      category: 'graphics',
      disciplineLabel: 'Design Systems & UI',
      disciplineTone: 'secondary',
      stackLabel: 'TypeScript · Modern CSS · Web Animations API',
      period: '2024',
      status: { label: 'Adopted by Startups', tone: 'primary' },
      title: 'Vectra UI — Tactile Component System with Micro-Physics',
      engineeringChallenge:
        'Bring back the weight, inertia, and tactile materiality of pressed paper in web interfaces without compromising accessibility or bloating runtime performance.',
      architecturalSolution:
        'Analytically computed spring physics in CSS custom properties and Web Animations. Zero heavy animation library dependencies. Total footprint: 3.8 KB gzipped.',
      actions: [
        {
          label: 'View interactive docs',
          href: '/en/posts/seed-webs-con-peso-tactil',
          variant: 'primary',
          external: false,
        },
        {
          label: 'Browse token catalog',
          href: 'https://github.com/victoraunon',
          variant: 'muted',
          external: true,
        },
      ],
      visual: {
        kind: 'micro-interaction-sandbox',
        title: 'Micro-Interaction Demo',
        badge: 'Zero-Dep',
        caption: 'Click the nodes to feel the physical oscillation response with zero extra JS.',
        nodes: [
          {
            id: 'elastic-spring',
            label: 'Elastic Spring',
            description: 'Elastic response with low-inertia damped return.',
            tone: 'surface',
          },
          {
            id: 'damped-motion',
            label: 'Damped Motion',
            description: 'Sober settling without excessive bounce for primary surfaces.',
            tone: 'primary',
          },
          {
            id: 'inertial-snap',
            label: 'Inertial Snap',
            description: 'Rotational snap with tactile weight on discrete controls.',
            tone: 'secondary',
          },
        ],
      },
      metrics: [
        {
          value: '3.8 KB',
          previousValue: '45 KB',
          label: 'Total gzipped size',
          tone: 'primary',
        },
        {
          value: '100/100',
          label: 'Lighthouse & full accessibility',
          tone: 'secondary',
        },
      ],
    },
  ],
  workshopHeader: {
    eyebrow: '02 / Experiments & Open Source',
    subtitle: 'The Testing Workshop',
    headline: 'Handcrafted micro-tools & shaders',
    description:
      'CLI utilities, experimental GLSL shaders, and small libraries published under the MIT license.',
  },
  workshopTools: [
    {
      id: 'fast-canvas-recorder',
      category: 'open-source',
      stackBadge: 'Rust · WebCodecs',
      stars: 428,
      name: 'fast-canvas-recorder',
      description:
        'Minimalist library to capture Canvas and WebGL frames to WebM/MP4 without freezing the main thread.',
      actionLabel: 'View MIT repository',
      href: 'https://github.com/victoraunon',
    },
    {
      id: 'minimal-crdt',
      category: 'open-source',
      stackBadge: 'TypeScript · CRDT',
      stars: 812,
      name: 'minimal-crdt',
      description:
        'Didactic implementation of a State-based CRDT in under 200 lines of TypeScript without unnecessary abstractions.',
      actionLabel: 'View source code',
      href: 'https://github.com/victoraunon',
    },
    {
      id: 'caustic-shader-glsl',
      category: 'open-source',
      stackBadge: 'GLSL · Shaders',
      stars: 340,
      name: 'caustic-shader-glsl',
      description:
        'Procedural water caustics and ethereal light dispersion shader optimized for mobile GPUs.',
      actionLabel: 'Explore on Shadertoy',
      href: 'https://www.shadertoy.com/',
    },
    {
      id: 'sqlite-opfs-starter',
      category: 'open-source',
      stackBadge: 'SQLite · Wasm OPFS',
      stars: 590,
      name: 'sqlite-opfs-starter',
      description:
        'Minimal template for building web apps with SQLite and local persistence without complex bundlers.',
      actionLabel: 'Clone boilerplate',
      href: 'https://github.com/victoraunon',
    },
  ],
  collaborationBridge: {
    contextLabel: 'High-Impact Collaboration',
    availabilityLabel: 'Available for 1 new project',
    headline: 'Building a product that demands this level of performance and rigor?',
    description:
      'I partner with founders and engineering teams who value speed, autonomy, and craftsmanship in code — from graphics rendering audits to end-to-end engines and foundational prototypes.',
    primaryCta: {
      label: 'Explore services & collaboration models',
      href: '/en/services',
      variant: 'primary',
      external: false,
    },
    secondaryCta: {
      label: 'Book a 20-min technical call',
      href: '/en/contact',
      variant: 'secondary',
      external: false,
    },
    trustFootnote: 'Direct engineer-to-founder collaboration · Prior NDA available',
  },
};
