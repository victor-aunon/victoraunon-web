import type { AboutViewModel } from '../domain/aboutTypes';

export const ABOUT_PROFILE_DATA_EN: AboutViewModel = {
  hero: {
    sectionTracker: 'About · Philosophy & Craft',
    atelierCode: 'ATELIER N° 01',
    headlinePrefix: 'From engine simulation to web software with ',
    headlineEmphasis: 'engineering judgment',
    headlineSuffix: ' and craft.',
    bioParagraphs: [
      'I transitioned into professional web development in 2023 after completing a PhD in Mechanical Engineering at Universitat Politècnica de València (UPV). During my thesis I spent years writing C++ simulation code, Python data pipelines, and engine models for European projects with Renault — yet halfway through I knew I didn’t want to stay in academia writing papers: I wanted to build real products and get my hands dirty in production code.',
      'Today I work as a Senior FullStack Developer focused on TypeScript, React, Next.js, and Node.js, and I spend a large part of my time designing AI-assisted engineering systems: local inference, task-based model routing, and deterministic validation harnesses. I care about architecture that stands the test of time: clean migrations, fast interfaces under complex flows, and automated tests that let you deploy with confidence.',
      'From Valencia, I combine product engineering with selective consultancy and this notebook, where I document what I test across frontend architecture, local inference, model routing, and AI workflows.',
    ],
    availabilityLabel: 'Available for selective technical consultancy',
    locationLabel: 'Valencia, Spain · UTC+1',
    portrait: {
      src: '/images/aboutme/recorte_cuadrado_lavanda.jpg',
      alt: 'Portrait of Víctor Auñón',
      monogram: 'VA / 2026',
      caption: 'Víctor Auñón — Valencia',
    },
  },
  manifesto: {
    eyebrow: 'Non-Negotiable Foundations',
    title: 'The Workshop Manifesto',
    lead: 'Four engineering principles I apply whenever I design, refactor, or audit a production system.',
    principles: [
      {
        id: 'architecture-clarity',
        numeral: 'I',
        codeLabel: 'ARCHITECTURE & CLARITY',
        title: 'Code you still understand a year from now',
        description:
          'I write software for the engineer who will maintain it long after everyone forgets why a decision was made. I prefer small modules, strict TypeScript contracts, and minimal indirection over flashy abstractions that get in the way while debugging.',
        footerLeft: 'Strict TypeScript',
        footerRight: 'Modular architecture',
      },
      {
        id: 'testing-reliability',
        numeral: 'II',
        codeLabel: 'TESTING & RELIABILITY',
        title: 'Tests over faith',
        description:
          'Testing — from domain TDD to integration and E2E suites — is the safety net that lets you refactor fearlessly. When inheriting or migrating a production platform, a reliable test suite beats any wishful design doc.',
        footerLeft: 'TDD & CI/CD',
        footerRight: 'Predictable deployments',
      },
      {
        id: 'performance-ux',
        numeral: 'III',
        codeLabel: 'PERFORMANCE & UX',
        title: 'Measurable performance in real flows',
        description:
          'A well-crafted interface stays responsive even when handling dense forms, financial dashboards, or complex state. Migrating a slow bundler, trimming unused bytes, or caring for accessibility pays off for both users and team velocity.',
        footerLeft: 'Web Vitals & accessibility',
        footerRight: 'Immediate response',
      },
      {
        id: 'criterion-tooling',
        numeral: 'IV',
        codeLabel: 'AI & ENGINEERING HARNESS',
        title: 'AI with a harness and human judgment',
        description:
          'AI only makes you faster when wrapped in a reliable harness: model routing by task complexity, local inference when cost or privacy matters, and automated quality gates. The tool executes; engineering judgment and ownership remain ours.',
        footerLeft: 'Local inference & routing',
        footerRight: 'Verifiable harness',
      },
    ],
  },
  timeline: {
    eyebrow: 'Career Path',
    title: 'Trajectory & Engineering Milestones',
    lead: 'From numerical simulation and engine research at UPV to production web platforms.',
    milestones: [
      {
        id: 'sngular-fundsdlt',
        roleAndOrganization: 'Sngular — Senior FullStack Developer',
        period: 'March 2026 — Present',
        contextLabel: 'Valencia · FundsDLT Project (International Fintech)',
        paragraphs: [
          'On the FundsDLT fintech platform, I work as a Senior Frontend Developer on institutional account and fund management interfaces with React and TypeScript.',
          'My focus is building a modular, maintainable UI architecture for complex operational workflows, leveraging AI-assisted engineering harnesses (model routing and automated quality gates) to sustain velocity without compromising financial-grade reliability.',
        ],
        tags: ['React', 'TypeScript', 'Frontend Architecture', 'Fintech', 'AI Workflows'],
        markerTone: 'current',
      },
      {
        id: 'sincrolab',
        roleAndOrganization: 'Sincrolab — Full Stack Web Developer & Frontend Developer',
        period: 'March 2023 — March 2026',
        contextLabel: 'Madrid · 3 years and 1 month in digital product',
        paragraphs: [
          'The leap I had been preparing for: leaving academic papers behind to build real digital products in production. I joined in March 2023 as a Frontend Developer and transitioned to Full Stack Web Developer (React & Node.js) in April 2024.',
          'I unified multiple apps into a shared-component monorepo, migrated the platform from CRA to Vite, expanded TypeScript and unit testing across the codebase, integrated key backend services (Stripe, Calendar, HubSpot, MOXO), and provided direct technical support to customer operations.',
        ],
        tags: ['React', 'Node.js', 'TypeScript', 'Vite', 'Redux', 'Stripe'],
        markerTone: 'recent',
      },
      {
        id: 'self-employed-web',
        roleAndOrganization: 'Independent Web Developer',
        period: 'August 2018 — December 2022',
        contextLabel: 'Valencia · Independent projects, client commissions & self-hosting',
        paragraphs: [
          'While completing my PhD, I turned web development into my second craft — building commercial sites with HTML, CSS, JavaScript, and Webpack, reusable JS modules (such as InstaFeed JS), and applications with React, Next.js (SSR), TypeScript, Tailwind CSS, and Firebase.',
          'In parallel, I used Python for scripting and strategy backtesting, managed Azure VMs to self-host my projects, and automated quality and deployment with ESLint, Jest, Cypress, and GitHub Actions.',
        ],
        tags: ['Next.js', 'React', 'TypeScript', 'Python', 'Cypress', 'Azure'],
        markerTone: 'past',
      },
      {
        id: 'upv-phd-research',
        roleAndOrganization:
          'Universitat Politècnica de València (UPV) — Researcher & PhD Mechanical Engineering',
        period: 'October 2016 — September 2021',
        contextLabel: 'Valencia · European projects with Renault SA & education 2008 — 2021',
        paragraphs: [
          'Spent five years as a researcher and PhD candidate on European projects with Renault SA (DIEPER, VEMOD, ULCGE) focused on 1D modeling, thermal optimization, and emissions reduction. Built collaborative C++ simulation code, Simulink control models, and Python data visualizations while teaching lab sessions.',
          'Completed all my degrees at UPV: PhD in Mechanical Engineering (2017–2021), MSc in Reciprocating Internal Combustion Engines (2016–2018), MSc (2012–2016) and BSc in Mechanical Engineering (2008–2011), authoring four peer-reviewed international journal papers.',
        ],
        tags: ['C++', 'Python', '1D Simulation', 'Simulink', 'PhD UPV'],
        markerTone: 'origin',
      },
    ],
  },
  toolbox: {
    eyebrow: 'Workshop Inventory',
    title: 'Toolbox & Materials',
    lead: 'The stack I rely on daily in production, chosen for stability, type safety, and long-term maintainability.',
    shelves: [
      {
        id: 'frontend-interfaces',
        title: 'Frontend & Interfaces',
        iconKey: 'layers',
        tone: 'primary',
        items: [
          {
            index: '01',
            name: 'Strict TypeScript',
            note: 'Explicit contracts across the entire codebase without loose any types',
          },
          {
            index: '02',
            name: 'React & Next.js',
            note: 'SSR, Server Components, and modular UI architecture',
          },
          {
            index: '03',
            name: 'Vite & Monorepos',
            note: 'Fast builds and shared libraries across applications',
          },
          {
            index: '04',
            name: 'Tailwind CSS & shadcn/ui',
            note: 'Accessible primitives and bespoke design systems',
          },
        ],
        priorityNote: 'Priority: Clarity, accessibility, and speed',
      },
      {
        id: 'backend-data-infra',
        title: 'AI, Backend & Infra',
        iconKey: 'database',
        tone: 'secondary',
        items: [
          {
            index: '01',
            name: 'Local Model Inference',
            note: 'Local execution with tight control over latency, cost, and privacy',
          },
          {
            index: '02',
            name: 'Model Routing & Agents',
            note: 'Task-aware model selection, MCP, and reproducible harnesses',
          },
          {
            index: '03',
            name: 'Node.js, GraphQL & REST',
            note: 'Typed services, predictable contracts, and third-party integrations',
          },
          {
            index: '04',
            name: 'Docker & Self-Hosted Infra',
            note: 'Containers, reproducible environments, and sober self-hosting',
          },
        ],
        priorityNote: 'Priority: Local control, smart routing, and reproducibility',
      },
      {
        id: 'quality-testing-craft',
        title: 'Quality, Testing & Craft',
        iconKey: 'compass',
        tone: 'tertiary',
        items: [
          {
            index: '01',
            name: 'Test-Driven Development',
            note: 'Unit, integration, and E2E tests as a real safety net',
          },
          {
            index: '02',
            name: 'Clean Architecture & SOLID',
            note: 'Clear separation between domain, application, and infrastructure',
          },
          {
            index: '03',
            name: 'CI/CD & GitHub Actions',
            note: 'Automated verification on every change before shipping',
          },
          {
            index: '04',
            name: 'Languages & Communication',
            note: 'Native Spanish & Catalan, full professional English',
          },
        ],
        priorityNote: 'Priority: Auditable, maintainable code',
      },
    ],
  },
  bridge: {
    clientsCard: {
      id: 'bridge-clients',
      eyebrow: 'Services & Consultancy',
      title: 'For Founders & Product Teams',
      description:
        'I partner with teams that need to bring order to their frontend, execute technical migrations without halting delivery, or adopt AI-assisted development workflows with real guardrails.',
      highlights: [
        'Technical migrations (CRA to Vite, monorepos, strict typing)',
        'Modular frontend architecture & web performance optimization',
        'Team AI workflows: model routing, local inference & quality harnesses',
      ],
      tone: 'primary',
      primaryAction: {
        label: 'View services & how I work',
        href: '/en/services',
        external: false,
      },
    },
    communityCard: {
      id: 'bridge-community',
      eyebrow: 'Community & Profiles',
      title: 'For Developers & Background',
      description:
        'I share projects, experiments, and technical notes openly. If you want to inspect how I structure code or connect professionally, here are my direct profiles.',
      highlights: [
        'Public repositories & web projects on GitHub (victor-aunon)',
        'Full career history, certifications & publications on LinkedIn',
        'Articles on architecture, local inference, model routing & AI workflows',
      ],
      tone: 'secondary',
      primaryAction: {
        label: 'Explore repositories on GitHub',
        href: 'https://github.com/victor-aunon',
        external: true,
      },
      secondaryAction: {
        label: 'View LinkedIn profile',
        href: 'https://www.linkedin.com/in/angelaunon/?locale=en-US',
        external: true,
      },
    },
  },
};
