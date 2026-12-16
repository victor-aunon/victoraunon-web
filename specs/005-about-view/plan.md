# Implementation Plan: Vista Editorial Sobre Mí & Trayectoria (Atelier Digital)

**Branch**: `005-about-view` | **Date**: 2026-12-16 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/005-about-view/spec.md`

## Summary

Redesign the About & Trajectory view under the Atelier Digital design system inspired by Stitch screen `Sobre Mí & Trayectoria` (`b08607789c194f62a89c4047c699a7c1`), serving the exact same editorial view at both `/sobre-mi` and `/about`. All biographical content, career milestones, academic background, and stack shelves are grounded in Víctor Ángel Auñón García's verified LinkedIn profile and written strictly in his `my-voice` style, featuring his existing repository portrait (`/images/aboutme/recorte_cuadrado_lavanda.jpg`) and `/services`/`/proyectos`-parity entry animations (`ReadingHorizon`, Hero registration, `ScrollReveal`).

## Technical Context

**Language/Version**: TypeScript 5.x (strict) on Node.js 24  
**Primary Dependencies**: Next.js 16 (App Router), React 19, Tailwind CSS v4 (semantic Atelier Digital tokens), `lucide-react`, Vite+ (`vp check`, `vp test --run`)  
**Storage**: Static typed domain catalog in `src/features/about/infrastructure/aboutProfileData.ts` (zero database or external API calls)  
**Testing**: `vite-plus/test` (`vp test --run`) + `@testing-library/react` for domain, application, and UI component tests  
**Target Platform**: Web (SSR + Client hydration on desktop, tablet, and mobile viewports)  
**Project Type**: Full-stack Next.js App Router web application  
**Performance Goals**: Instant SSR HTML, `CLS = 0` on portrait and fallback states, `0 px` horizontal overflow at 375px / 768px / 1280px+, zero new runtime dependencies  
**Constraints**: Clean Architecture unidirectional boundaries (`domain` -> `application` -> `infrastructure`/`ui` -> `app/`), one component per file, business logic functions <= 50 lines / complexity <= 10, zero raw unsemantic colors or arbitrary Tailwind brackets, zero `process.env` direct access, strict `my-voice` copy constraints  
**Scale/Scope**: 1 vertical feature slice (`src/features/about/`), 1 composition root (`lib/aboutView.ts`), 2 thin route delivery directories (`app/sobre-mi/` and `app/about/`), minor updates to `HeaderNav.tsx` and `Footer.tsx`, and 3 test suites.

## Constitution Check

*GATE: Must pass before Phase 0 research and re-checked after Phase 1 design.*

- **Clean Architecture Boundaries**: PASS — `src/features/about/domain/` has zero external imports; `application/` imports only `domain/`; `infrastructure/` implements `AboutRepository`; `ui/` consumes `AboutViewModel`; `app/sobre-mi/` and `app/about/` are thin delivery adapters invoking `lib/aboutView.ts`.
- **Quality Gate Integrity**: PASS — Zero modifications to `vite.config.ts`, `package.json` quality scripts, `.specify/scripts/bash/*`, or `.specify/extensions.yml`.
- **Atomic Design & Function Limits**: PASS — Strictly one React component per file under `src/features/about/ui/`; pure domain validation helpers decomposed into <= 50-line functions with cyclomatic complexity <= 10.
- **Impeccable UI Craft Lifecycle**: PASS — Includes semantic Atelier Digital tokens, WCAG AA contrast, loading skeletons (`loading.tsx`), error boundaries (`error.tsx` + `AboutErrorState.tsx`), portrait fallback (`CLS = 0`), and `prefers-reduced-motion` parity via `ReadingHorizon` and `ScrollReveal`.
- **Typed Env Config**: PASS — No new environment variables required; zero direct `process.env` access.
- **Test Runner Imports**: PASS — All new tests import from `'vite-plus/test'`.

## Project Structure

### Documentation (this feature)

```text
specs/005-about-view/
├── spec.md                       # Feature specification (/speckit-specify)
├── checklists/
│   └── requirements.md           # Spec quality validation checklist
├── plan.md                       # This implementation plan
├── research.md                   # Phase 0 technical decisions
├── data-model.md                 # Phase 1 domain entities & invariants
├── quickstart.md                 # Phase 1 runnable validation guide
├── runtime.json                  # Dev server runtime contract
├── contracts/
│   └── about-view-contract.md    # Phase 1 UI, route & data contract
└── tasks.md                      # Phase 2 task breakdown (/speckit-tasks)
```

### Source Code (repository root)

```text
src/features/about/
├── domain/
│   ├── aboutTypes.ts             # Pure domain interfaces & value types
│   └── aboutValidation.ts        # Deterministic invariant & URL validators
├── application/
│   ├── aboutRepository.ts        # Repository port interface
│   └── getAboutView.ts           # Use case returning Result<AboutViewModel>
├── infrastructure/
│   ├── aboutProfileData.ts       # Verified LinkedIn bio, manifesto, timeline, toolbox & bridge (my-voice)
│   └── staticAboutRepository.ts  # Adapter implementing AboutRepository
└── ui/
    ├── EditorialAboutView.tsx    # Top-level view orchestrating ReadingHorizon, Hero & ScrollReveal sections
    ├── AboutHeroSection.tsx      # Section 1: tracker, H1, drop-cap bio, availability/location & portrait
    ├── AboutPortraitCard.tsx     # Client portrait frame with /images/aboutme/recorte_cuadrado_lavanda.jpg + CLS=0 fallback
    ├── ManifestoSection.tsx      # Section 2: 2x2 grid of 4 guiding principles
    ├── ManifestoCard.tsx         # Individual principle card with Roman numeral & footer indicators
    ├── CareerTimelineSection.tsx # Section 3: vertical editorial timeline (4 verified LinkedIn milestones)
    ├── CareerMilestoneItem.tsx   # Individual milestone node, period, context, paragraphs & tech tags
    ├── ToolboxSection.tsx        # Section 4: 3 categorized stack shelves
    ├── ToolboxShelfCard.tsx      # Individual shelf card with 01-04 numbered tools & priority footer
    ├── ConnectionBridgeSection.tsx # Section 5: 2-column bridge (Clients & Community/Profiles)
    ├── ConnectionBridgeCard.tsx  # Individual bridge card with bullets & validated primary/secondary links
    ├── AboutLoadingSkeleton.tsx  # Shared editorial loading skeleton for /sobre-mi and /about
    └── AboutErrorState.tsx       # Controlled editorial error state with retry & /contact fallback

lib/
└── aboutView.ts                  # Composition root wiring StaticAboutRepository + getAboutView + shared metadata

app/sobre-mi/
├── layout.tsx                    # Shared metadata (canonical: /sobre-mi)
├── page.tsx                      # Thin Server Component rendering EditorialAboutView
├── loading.tsx                   # Renders AboutLoadingSkeleton
└── error.tsx                     # Client error boundary rendering AboutErrorState

app/about/
├── layout.tsx                    # Shared metadata (canonical: /sobre-mi)
├── page.tsx                      # Thin Server Component rendering exact same EditorialAboutView
├── loading.tsx                   # Renders AboutLoadingSkeleton
└── error.tsx                     # Client error boundary rendering AboutErrorState

components/
├── Header/HeaderNav.tsx          # Update "Sobre mí" href to /sobre-mi & active match for ['/sobre-mi', '/about']
└── Footer/Footer.tsx             # Update "Sobre mí" href to /sobre-mi & LinkedIn URL to angelaunon

__tests__/
├── aboutDomain.test.ts           # Domain validation, URL safety & my-voice invariant tests
├── getAboutView.test.ts          # Use case success & repository failure tests
└── EditorialAboutView.test.tsx   # Rendering, dual-route parity, portrait fallback & a11y tests
```

**Structure Decision**: Mirrors the proven Clean Architecture vertical slices in `src/features/services/` and `src/features/projects/`, adding a shared composition root (`lib/aboutView.ts`) so `app/sobre-mi/` and `app/about/` remain thin 14-line delivery wrappers with zero logic duplication.

## Complexity Tracking

No Constitution Check violations. Zero complexity exceptions required.
