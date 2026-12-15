# Implementation Plan: Vista Editorial de Servicios y Tarifas (Atelier Digital)

**Branch**: `003-services-view` | **Date**: 2026-12-15 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/003-services-view/spec.md`

## Summary

Design and implement the dedicated editorial Services & Pricing view (`/services`) matching the **Atelier Digital** Stitch reference screen *"Servicios y Tarifas"* (`projects/12272469667348468104/screens/b0422114a0cf425f9092785f9004734c`). Build the feature as a Clean Architecture vertical slice under `src/features/services/` (`domain/`, `application/`, `infrastructure/`, `ui/`) wired through a thin server composition root (`lib/servicesView.ts`) and Next.js App Router delivery layer (`app/services/page.tsx`, `layout.tsx`, `error.tsx`, `loading.tsx`). Update global navigation (`components/Header/`) and the home showcase CTA (`src/features/home/ui/ServicesShowcase.tsx`) to link directly to `/services` with active-state highlighting.

## Technical Context

**Language/Version**: TypeScript 5.7.3 (strict mode) on Node.js 22+  
**Primary Dependencies**: Next.js 16.1.1 (App Router), React 19.2.3, Tailwind CSS 4 (`@theme` Atelier Digital tokens in `app/globals.css`), `lucide-react`  
**Storage**: Versioned static domain catalog in `src/features/services/infrastructure/staticServicesRepository.ts` + centralized typed configuration in `src/config/env.ts`  
**Testing**: Vite+ (`vp check`, `vp test --run` with `vite-plus/test`), React Testing Library, JSDOM, Playwright + `@axe-core/playwright` for visual/a11y verification  
**Target Platform**: Modern web browsers (Desktop 1280px+, Tablet 768px, Mobile 375px), SSR/SSG via Next.js App Router  
**Project Type**: Full-stack web application (Next.js App Router)  
**Performance Goals**: `CLS = 0` (explicit avatar dimensions + deterministic skeleton), `0px` horizontal overflow across 375px–1440px, instant reduced-motion fallback  
**Constraints**:
- Zero new npm dependencies required
- Strictly one component per file in `ui/`
- Domain/Application/Infrastructure functions <= 50 lines, cyclomatic complexity <= 10, max depth <= 3, max params <= 4
- Zero `infrastructure/` imports in `app/**/*.tsx`, `components/**`, or `src/**/ui/**` (enforced by Oxlint in `vite.config.ts`)
- Zero direct `process.env` access outside `src/config/env.ts` (enforced by `.specify/scripts/bash/check-env-config.sh`)
- Never build after changes (`vp check` + `vp test --run` only)
- Preserve all existing tests (`__tests__/Header.test.tsx`, `__tests__/EditorialHome.test.tsx`, etc.) untouched and passing

**Scale/Scope**: 1 vertical feature slice (`src/features/services/`), 1 composition root (`lib/servicesView.ts`), 4 route files in `app/services/`, 1 typed env field in `src/config/env.ts`, targeted nav/CTA updates in `components/Header/` and `src/features/home/ui/ServicesShowcase.tsx`, and unit/component tests.

## Constitution Check

*Pre-Design & Post-Design Gate Evaluation:*

- **Clean Architecture Boundaries**: PASS — Strict unidirectional dependency flow (`domain/` -> zero external deps; `application/` -> `domain/` only; `infrastructure/` -> `application/` + `domain/` + `src/config/env`; `ui/` -> `domain/` + React; `lib/servicesView.ts` composition root bridges `app/services/page.tsx` to `application/` + `infrastructure/` without violating `vite.config.ts` Oxlint rules).
- **Centralized Typed Env Configuration**: PASS — Optional booking URL (`SERVICES_BOOKING_URL`) is declared and parsed strictly in `src/config/env.ts`; zero direct `process.env` reads anywhere in `src/features/services/` or `app/services/`.
- **Function Complexity Limits**: PASS — All domain validators, catalog builders, use case functions, and repository adapters are small single-responsibility functions (<= 50 lines, complexity <= 10, depth <= 3, params <= 4).
- **Styling & Token Integrity**: PASS — Uses existing Atelier Digital `@theme` semantic tokens in `app/globals.css`. Zero raw hex colors or arbitrary brackets in Tailwind utilities; zero ghost CSS classes.
- **Atomic Design**: PASS — Strictly one React component per file under `src/features/services/ui/` and `components/Header/`.
- **Impeccable UI Craft Lifecycle**: PASS — Includes loading skeleton (`app/services/loading.tsx`), degraded editorial error state (`app/services/error.tsx` + `ServicesErrorState.tsx`), portrait initials fallback (`AuthorPortrait.tsx`), `prefers-reduced-motion` support (pulse disabled on `completo` and under reduced motion), and WCAG AA contrast + full keyboard/ARIA FAQ accordion.
- **Quality Gate & Evidence Integrity**: PASS — Zero modifications to `vite.config.ts`, `package.json` scripts, `.specify/scripts/`, `.specify/extensions.yml`, or existing test files.

## Project Structure

### Documentation (this feature)

```text
specs/003-services-view/
├── spec.md                              # Audited feature specification (98/100)
├── SPEC_AUDIT.md                        # Specification completeness audit
├── plan.md                              # This file (/speckit-plan output)
├── research.md                          # Phase 0 technical decisions & rationale
├── data-model.md                        # Phase 1 domain entities, invariants & state rules
├── quickstart.md                        # Phase 1 runnable validation scenarios
├── runtime.json                         # Full-stack dev server runtime contract
├── contracts/
│   └── services-view-contract.md        # Phase 1 ports, use case, route & UI contracts
└── tasks.md                             # Phase 2 output (/speckit-tasks — next step)
```

### Source Code (repository root)

```text
src/config/
└── env.ts                               # Add optional typed SERVICES_BOOKING_URL field

lib/
└── servicesView.ts                      # Server composition root wiring repository -> use case

app/services/
├── layout.tsx                           # Route metadata (title, description, OpenGraph, canonical)
├── page.tsx                             # Thin delivery layer invoking loadServicesView()
├── error.tsx                            # Recoverable editorial error boundary (no stack traces)
└── loading.tsx                          # CLS-safe Atelier Digital services skeleton

components/Header/
├── Header.tsx                           # Link "Servicios" -> /services using HeaderNav
└── HeaderNav.tsx                        # Client nav links with usePathname() active indicator

src/features/home/ui/
└── ServicesShowcase.tsx                 # Update primary CTA "Ver servicios y disponibilidad" -> /services

src/features/services/
├── domain/
│   ├── servicesTypes.ts                 # Pure entities & value objects (AtelierAvailability, etc.)
│   └── servicesValidation.ts            # Email/URL validators, cardinality invariants, entity builder
├── application/
│   ├── servicesRepository.ts            # Repository port interface + typed GetServicesViewResult
│   └── getServicesView.ts               # Use case validating catalog and returning ok | error
├── infrastructure/
│   ├── servicesCatalogData.ts           # Structured Spanish Atelier Digital services catalog data
│   └── staticServicesRepository.ts      # Repository adapter reading catalog + env.SERVICES_BOOKING_URL
└── ui/
    ├── AvailabilityBadge.tsx            # Synchronized status dot + label (pulse off on completo/reduced-motion)
    ├── ServicesHeroHeader.tsx           # Top context bar, italic-accented H1, lead copy, "Estado del Atelier" card
    ├── CraftsmanshipPillars.tsx         # "01 / Principios Fundacionales" 3-column pillars grid
    ├── ModalityCard.tsx                 # Single service modality card (standard vs featured Modality B)
    ├── ServiceModalitiesSection.tsx     # "02 / Tarifas Transparentes" 4-column responsive modalities grid
    ├── ExecutionMethodologySection.tsx  # "03 / Metodología de Ejecución" 4 numbered chronological steps
    ├── FitCriteriaSection.tsx           # "04 / Calificación de Interés" symmetric 2-column fit matrix
    ├── FaqAccordion.tsx                 # "05 / Claridad Operativa" accessible client FAQ accordion (5 items)
    ├── AuthorPortrait.tsx               # Client portrait image with deterministic VA initials fallback (CLS=0)
    ├── DirectContactSection.tsx         # "Atelier Directo" closing CTA block + Author personal seal card
    ├── ServicesErrorState.tsx           # Controlled degraded editorial error state with retry & /contact link
    └── EditorialServicesView.tsx        # Top-level composition orchestrating all 7 editorial sections

__tests__/
├── servicesDomain.test.ts               # Unit tests: email/URL validation, cardinalities, availability enum, invariants
├── getServicesView.test.ts              # Unit tests: use case ok / catalog_error / validation_error paths
├── staticServicesRepository.test.ts     # Unit tests: infrastructure adapter + booking URL env wiring
└── EditorialServicesView.test.tsx       # Component tests: all 7 sections, Modality B highlight, FAQ ARIA/keyboard, portrait fallback, availability sync
```

**Structure Decision**: Clean Architecture vertical slice under `src/features/services/` following the exact pattern established by `src/features/home/` (`001`) and `src/features/post-detail/` (`002`), paired with a thin server composition root (`lib/servicesView.ts`) to satisfy Oxlint's strict UI-to-Infrastructure boundary rule.

## Complexity Tracking

No Constitution or Clean Architecture violations. All gates pass without exceptions.
