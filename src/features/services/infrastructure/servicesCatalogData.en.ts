import type { ServicesViewModel } from '../domain/servicesTypes';

export const SERVICES_CATALOG_BASE_EN: ServicesViewModel = {
  contextLabel: 'For Clients & Founders — Consultancy Offer',
  referenceCode: 'Rates & Models N° 03',
  headlinePrefix: 'Artisanal engineering for products that ',
  headlineEmphasis: 'matter',
  headlineSuffix: '.',
  leadCopy:
    'I work directly with founders, CTOs, and product teams to design resilient architectures, accelerate critical launches, and craft interfaces with measurable performance and lasting technical rigor.',
  availability: {
    status: 'disponible',
    headline: 'Available for 1 new project',
    authorBadgeLabel: 'Available · 1 open slot',
    responseGuarantee: '< 24 business hours',
    ndaGuarantee: 'Prior NDA available',
  },
  pillars: [
    {
      id: 'trato-directo',
      icon: 'direct',
      title: 'Direct engineer-to-founder collaboration',
      description:
        'No sales intermediaries, account managers, or handoffs to junior profiles. The person designing the architecture with your team is the one writing and reviewing the code.',
      closingTag: 'ASYNC & DIRECT COMMUNICATION',
    },
    {
      id: 'codigo-duradero',
      icon: 'code',
      title: 'Code as a durable asset',
      description:
        'Clean architecture, strict typing, and automated tests designed so your internal team can inherit and evolve the system without hidden debt or bottlenecks.',
      closingTag: '100% INTELLECTUAL PROPERTY',
    },
    {
      id: 'rendimiento-tactil',
      icon: 'performance',
      title: 'Tangible & tactile performance',
      description:
        'Obsession with visual detail, Core Web Vitals, perceived response times, and real accessibility. Every interaction feels intentional and fast.',
      closingTag: 'VERIFIABLE PRODUCTION METRICS',
    },
  ],
  modalitiesIntro:
    'Fixed quotes after a 30-minute fit call. No hourly billing surprises or hidden costs: you know exactly what you receive, when, and under which quality criteria.',
  modalities: [
    {
      id: 'auditoria-optimizacion',
      code: 'A',
      title: 'Audit & Optimization',
      summary:
        'Deep diagnostic of performance, frontend/full-stack architecture, and bottlenecks in products already running in production.',
      featured: false,
      deliverables: [
        'Technical report prioritized by business impact',
        'Real profiling of Core Web Vitals and JS/CSS bundles',
        'Incremental refactoring plan without halting delivery',
        '90-min handover session with your engineering team',
      ],
      ctaLabel: 'Request Audit',
    },
    {
      id: 'sprint-arquitectura-prototipado',
      code: 'B',
      title: 'Architecture & Prototyping Sprint',
      summary:
        'From validated idea or critical redesign to production in weeks, with technical and visual foundations built to scale.',
      featured: true,
      badgeLabel: 'Most requested model',
      deliverables: [
        'Clean vertical architecture & bespoke design system',
        'End-to-end production-ready implementation',
        'Critical test suite & accessibility verification',
        'Handover documentation & 30-day warranty',
      ],
      ctaLabel: 'Book Architecture Sprint',
    },
    {
      id: 'acompanamiento-fractional',
      code: 'C',
      title: 'Technical Advisory & Fractional Lead',
      summary:
        'Ongoing senior technical leadership for growing teams that need architectural judgment without hiring a full-time role.',
      featured: false,
      deliverables: [
        'Weekly architecture & key Pull Request reviews',
        'Direct mentoring for frontend & full-stack engineers',
        'Standards definition, CI/CD, and tech debt reduction',
        'Direct availability for critical product decisions',
      ],
      ctaLabel: 'Check Availability',
    },
    {
      id: 'ai-partner-automatizacion',
      code: 'D',
      title: 'AI Partner & Pragmatic Automation',
      summary:
        'Real integration of AI workflows and assisted tooling into your product or engineering process, focused on measurable ROI and control.',
      featured: false,
      deliverables: [
        'Audit of high-ROI automation opportunities',
        'Workflow & agent design with deterministic evaluation',
        'Secure integration in your stack with cost controls',
        'Hands-on team enablement in AI-first workflows',
      ],
      ctaLabel: 'Request AI Partner',
    },
  ],
  executionSteps: [
    {
      order: '01',
      title: 'Fit Filter',
      description:
        'Direct technical conversation to understand business goals, current constraints, and honestly confirm whether I am the right fit.',
      metricLabel: 'DURATION: 30 MINUTES',
    },
    {
      order: '02',
      title: 'Fixed Proposal',
      description:
        'Clear document with exact scope, verifiable deliverables, milestone calendar, and fixed fee before writing the first line of code.',
      metricLabel: 'TURNAROUND: 48 HOURS',
    },
    {
      order: '03',
      title: 'Execution & Demos',
      description:
        'Continuous progress in your real repository with navigable weekly demos, transparent async updates, and traceable decisions.',
      metricLabel: 'CADENCE: WEEKLY',
    },
    {
      order: '04',
      title: 'Handover & Warranty',
      description:
        'Deployment, clear documentation for your team, and an included warranty window to ensure a frictionless transition.',
      metricLabel: 'WARRANTY: 30 DAYS',
    },
  ],
  fitGroups: [
    {
      tone: 'positive',
      title: 'We are a great fit if:',
      items: [
        'You treat engineering quality and visual polish as a real competitive advantage.',
        'You want a senior technical partner who challenges assumptions and favors simplicity.',
        'You need verifiable production results without agency bureaucracy or delays.',
        'You prefer direct, async communication and decisions grounded in data and architecture.',
      ],
    },
    {
      tone: 'negative',
      title: 'Probably not the right fit if:',
      items: [
        'You are looking for the cheapest hourly rate or purely mechanical execution.',
        'Your project only needs a throwaway template without tests or maintainability.',
        'You need a 10-person team under a traditional body-shopping model.',
        'Your workflow requires constant daily meetings with no room for deep technical work.',
      ],
    },
  ],
  faqs: [
    {
      id: 'forma-de-pago',
      question: 'How do billing and payment terms work?',
      answer:
        'Fixed-scope projects are typically split 50% upfront to reserve the calendar window and 50% upon validated delivery (or biweekly milestones for longer sprints). Monthly advisory is billed at the start of each month. Direct EU invoicing from Spain in EUR, USD, or Stablecoins.',
      defaultOpen: false,
    },
    {
      id: 'propiedad-intelectual',
      question: 'Who owns the intellectual property of the code and design?',
      answer:
        '100% of the intellectual property for source code, architecture, documentation, and assets transfers to your company upon payment. Everything is built directly in your repositories.',
      defaultOpen: false,
    },
    {
      id: 'integracion-equipos',
      question: 'How do you integrate with our internal team and tools?',
      answer:
        'I plug into your existing workflow (GitHub/GitLab, Linear/Jira, Slack/Discord) respecting commit conventions, PRs, and code reviews. The goal is to elevate team velocity, never create isolated silos.',
      defaultOpen: false,
    },
    {
      id: 'ampliaciones-alcance',
      question: 'What happens if the scope changes mid-project?',
      answer:
        'Change is natural in living products. If a new need arises outside the agreed scope, we evaluate together whether it replaces another sprint priority or gets quoted transparently as an additional block before executing.',
      defaultOpen: false,
    },
    {
      id: 'enfoque-ai-partner',
      question: 'What does the AI Partner approach look like in practice?',
      answer:
        'No hype or fragile demos. We identify workflows where AI brings real time savings or differentiation, build measurable integrations with tests and strict cost caps, and leave your team autonomous to operate them.',
      defaultOpen: false,
    },
  ],
  contactProfile: {
    email: 'hola@victoraunon.com',
    bookingUrl: '/en/contact',
    bookingIsExternal: false,
    bookingCtaLabel: 'Book a 20-min call',
    administrativeNotes: [
      'Direct EU invoicing',
      'Payments in EUR / USD / Stablecoins',
      'Standard NDA available',
    ],
    authorName: 'Víctor Auñón',
    authorRole: 'Principal Engineer & Consultant',
    authorQuote:
      '“I build software with the rigor of a precision workshop: less noise, better decisions, and results that endure.”',
    authorLocation: 'BASE: SPAIN (CET)',
    authorPortraitUrl: 'https://github.com/victor-aunon.png?size=200',
    authorInitials: 'VA',
  },
};
