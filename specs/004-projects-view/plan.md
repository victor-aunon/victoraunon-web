# Implementation Plan: Vista Editorial de Proyectos & Artefactos de Taller (Atelier Digital)

**Branch**: `004-projects-view` | **Date**: 2026-12-15 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/004-projects-view/spec.md`

## Summary

Design and implement the dedicated editorial Projects & Workshop Artifacts view (`/proyectos`) matching the **Atelier Digital** Stitch reference screen *"Proyectos & Artefactos de Taller"* (`projects/12272469667348468104/screens/290ea79294dd4c4684bd02282a685d98`), applying the exact same section entry animations as `/services` (`ReadingHorizon`, hero editorial registration `.atelier-rule-draw` + `.atelier-editorial-focus`, and `ScrollReveal` around each major section). Build the feature as a Clean Architecture vertical slice under `src/features/projects/` (`domain/`, `application/`, `infrastructure/`, `ui/`) wired through a thin server composition root (`lib/projectsView.ts`) and Next.js App Router delivery layer (`app/proyectos/{layout,page,error,loading}.tsx`). Update global navigation (`components/Header/HeaderNav.tsx`) so "Proyectos" links directly to `/proyectos` with active-state highlighting.

## Technical Context

**Language/Version**: TypeScript 5.7.3 (strict mode) on Node.js 22+  
**Primary Dependencies**: Next.js 16.1.1 (App Router), React 19.2.3, Tailwind CSS 4 (`@theme` Atelier Digital tokens and `.atelier-*` motion classes in `app/globals.css`), `lucide-react`  
**Storage**: Versioned static domain catalog in `src/features/projects/infrastructure/projectsCatalogData.ts` + `staticProjectsRepository.ts`, plus centralized typed configuration in `src/config/env.ts` (reusing `SERVICES_BOOKING_URL` for optional external call booking)  
**Testing**: Vite+ (`vp check`, `vp test --run` with `vite-plus/test`), React Testing Library, JSDOM  
**Target Platform**: Modern web browsers (Desktop 1280px+, Tablet 768px, Mobile 375px), SSR/SSG via Next.js App Router  
**Project Type**: Full-stack web application (Next.js App Router)  
**Performance Goals**: `CLS = 0` (fixed aspect/height containers for editorial visual panels + deterministic loading skeleton), `0px` horizontal overflow across 375px–1440px, instant `prefers-reduced-motion` fallback  
**Constraints**:
- Zero new npm dependencies required
- Strictly one React component per file in `ui/`
- Domain/Application/Infrastructure functions <= 50 lines, cyclomatic complexity <= 10, max depth <= 3, max params <= 4
- Zero `infrastructure/` imports in `app/**/*.tsx`, `components/**`, or `src/**/ui/**` (enforced by Oxlint in `vite.config.ts`)
- Zero direct `process.env` access outside `src/config/env.ts` (enforced by `.specify/scripts/bash/check-env-config.sh`)
- Never build after changes (`vp check` + `vp test --run` only)
- Preserve all existing tests untouched and passing (updating any header nav test expectation only if an existing test asserts `/#proyectos`)

**Scale/Scope**: 1 vertical feature slice (`src/features/projects/`), 1 composition root (`lib/projectsView.ts`), 4 route files in `app/proyectos/`, 1 targeted nav link update in `components/Header/HeaderNav.tsx`, and unit/component tests under `__tests__/`.

## Constitution Check

*Pre-Design & Post-Design Gate Evaluation:*

- **Clean Architecture Boundaries**: PASS — Strict unidirectional dependency flow (`domain/` -> zero external deps; `application/` -> `domain/` only; `infrastructure/` -> `application/` + `domain/` + `src/config/env`; `ui/` -> `domain/` + React + shared `components/ui/`; `lib/projectsView.ts` composition root bridges `app/proyectos/page.tsx` to `application/` + `infrastructure/`).
- **Centralized Typed Env Configuration**: PASS — Reuses `env.SERVICES_BOOKING_URL` from `src/config/env.ts`; zero direct `process.env` reads anywhere in `src/features/projects/` or `app/proyectos/`.
- **Function Complexity Limits**: PASS — All domain validators, pure filter helpers, catalog builders, use case functions, and repository adapters are small single-responsibility functions (<= 50 lines, complexity <= 10, depth <= 3, params <= 4).
- **Styling & Token Integrity**: PASS — Uses existing Atelier Digital `@theme` semantic tokens and `.atelier-*` motion classes in `app/globals.css`. Zero raw hex colors or arbitrary brackets in Tailwind utilities; zero ghost CSS classes.
- **Atomic Design**: PASS — Strictly one React component per file under `src/features/projects/ui/`.
- **Impeccable UI Craft Lifecycle**: PASS — Includes loading skeleton (`app/proyectos/loading.tsx`), degraded editorial error state (`app/proyectos/error.tsx` + `ProjectsErrorState.tsx`), empty filter state with reset button, editorial image fallback (`AtelierNotesVisual.tsx`), `prefers-reduced-motion` support across all entry/hover/sandbox interactions, and WCAG AA contrast + full keyboard/ARIA support.
- **Quality Gate & Evidence Integrity**: PASS — Zero modifications to `vite.config.ts`, `package.json` scripts, `.specify/scripts/`, or `.specify/extensions.yml`.

## Project Structure

### Documentation (this feature)

```text
specs/004-projects-view/
├── spec.md                              # Feature specification
├── checklists/
│   └── requirements.md                  # Spec quality checklist (16/16 passed)
├── plan.md                              # This file (/speckit-plan output)
├── research.md                          # Phase 0 technical decisions & rationale
├── data-model.md                        # Phase 1 domain entities, invariants & filter rules
├── quickstart.md                        # Phase 1 runnable validation scenarios
├── runtime.json                         # Full-stack dev server runtime contract
├── contracts/
│   └── projects-view-contract.md        # Phase 1 ports, use case, route & UI contracts
└── tasks.md                             # Phase 2 output (/speckit-tasks — next step)
```

### Source Code (repository root)

```text
lib/
└── projectsView.ts                      # Server composition root wiring repository -> use case

app/proyectos/
├── layout.tsx                           # Route metadata (title, description, OpenGraph, canonical /proyectos)
├── page.tsx                             # Thin delivery layer invoking loadProjectsView()
├── error.tsx                            # Recoverable editorial error boundary (no stack traces)
└── loading.tsx                          # CLS-safe Atelier Digital projects skeleton

components/Header/
└── HeaderNav.tsx                        # Update "Proyectos" href -> /proyectos, matchPath -> /proyectos

src/features/projects/
├── domain/
│   ├── projectsTypes.ts                 # Pure domain entities & value objects
│   ├── projectsValidation.ts            # Deterministic invariants (URLs, non-empty text, stars, cardinality)
│   └── projectsFilter.ts                # Pure category filter & dynamic artifact count computation
├── application/
│   ├── projectsRepository.ts            # ProjectsRepository port & GetProjectsViewResult union
│   └── getProjectsView.ts               # Use case: fetch from port + validate invariants + map typed errors
├── infrastructure/
│   ├── projectsCatalogData.ts           # Static editorial catalog matching Stitch reference screen
│   └── staticProjectsRepository.ts      # ProjectsRepository adapter reading catalog + env.SERVICES_BOOKING_URL
└── ui/
    ├── EditorialProjectsView.tsx        # Top-level view orchestrating ReadingHorizon, Hero, interactive filter & ScrollReveal sections
    ├── ProjectsHeroHeader.tsx           # Eyebrow (01 / Índice...), animated hairline rule, H1 with emphasis focus, lead copy & filter tabs
    ├── ProjectFilterBar.tsx             # Accessible 5-tab category filter bar with dynamic count badge
    ├── FeaturedProjectsSection.tsx      # Filtered case study list + editorial empty state with reset action
    ├── FeaturedProjectCard.tsx          # Editorial case study card (narrative, challenge/solution, links, visual panel, metrics)
    ├── ProjectVisualPanel.tsx           # Dispatcher for the 3 visual variants (telemetry SVG, editorial image, micro-interaction sandbox)
    ├── FrameTelemetryVisual.tsx         # Kroma Engine SVG frame latency visualization (120.0 FPS, Meta 8.3ms)
    ├── EditorialImageVisual.tsx         # Atelier Notes visual with graceful CLS-safe typographic fallback on image error
    ├── MicroInteractionSandbox.tsx      # Vectra UI interactive 3-node tactile sandbox (Elastic Spring, Damped Motion, Inertial Snap)
    ├── ProjectMetricsGrid.tsx           # Quantified metrics grid (2 or 3 columns, optional crossed-out baseline)
    ├── WorkshopToolsSection.tsx         # 02 / Experimentos y Código Abierto — 4-column Bento grid
    ├── WorkshopToolCard.tsx             # Single open-source micro-tool card (stack, stars, mono title, description, link)
    ├── CollaborationBridgeSection.tsx   # Final CTA banner -> /services and /contact (or validated booking URL)
    └── ProjectsErrorState.tsx           # Editorial degraded error state with retry & /contact fallback

__tests__/
├── projectsDomain.test.ts               # Domain invariants, URL validation & pure filtering unit tests
├── getProjectsView.test.ts              # Application use case success & typed error tests
└── EditorialProjectsView.test.tsx       # Component tests: rendering, filtering, empty state, sandbox, fallback, a11y
```

**Structure Decision**: Mirrors `src/features/services/` (`003-services-view`) and `src/features/post-detail/` (`002-post-detail-view`) verbatim so every vertical slice in the repository shares identical Clean Architecture layering, composition root placement (`lib/`), and Next.js App Router delivery (`app/proyectos/`).

## Complexity Tracking

No Constitution violations. All gates pass without exceptions.
