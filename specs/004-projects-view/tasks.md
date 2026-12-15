# Tasks: Vista Editorial de Proyectos & Artefactos de Taller (Atelier Digital)

**Input**: Design documents from `specs/004-projects-view/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/projects-view-contract.md`, `quickstart.md`, `runtime.json`

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Maps task to its User Story (`[US1]`, `[US2]`, `[US3]`, `[US4]`)
- Verification tasks are tagged with `[verify:<gate>]` and derived automatically by the gate ledger (never hand-ticked).

---

## Phase 1: Foundational — Clean Architecture Slice (Domain, Application & Infrastructure)

**Purpose**: Pure domain entities, URL/cardinality invariant validators, pure category filter helper, repository port, `getProjectsView` use case, static Spanish Atelier Digital catalog repository (reusing `env.SERVICES_BOOKING_URL`), and server composition root. Blocks all UI user stories.

**⚠️ CRITICAL**: Strictly respect unidirectional Clean Architecture boundaries (`vite.config.ts`) and function limits (`<= 50` lines, cyclomatic complexity `<= 10`, max depth `<= 3`, max params `<= 4`).

- [ ] T001 [P] Define pure readonly domain entities and value objects (`ProjectCategory`, `ProjectFilterId`, `ProjectFilterTab`, `ProjectStatusTone`, `ProjectStatus`, `ProjectActionLink`, `ProjectMetric`, `SandboxNodeId`, `SandboxNode`, `ProjectVisualSpec` discriminated union `'telemetry' | 'editorial-image' | 'micro-interaction-sandbox'`, `FeaturedProject`, `WorkshopTool`, `WorkshopHeader`, `CollaborationBridge`, `ProjectsCatalogInput`, `ProjectsViewModel`, `ProjectsValidationError`) in `src/features/projects/domain/projectsTypes.ts`
- [ ] T002 [P] Implement pure domain validators (`isSafeProjectHref` allowing internal `/...` without `//` or valid `https://` URL and rejecting `#`/`javascript:`/`data:`/`http://`/empty, `resolveBookingHref` defaulting to `'/contact'`, and `validateProjectsCatalog` enforcing exact cardinalities: 5 filter tabs `all|graphics|local-first|open-source|consulting`, 3 featured projects with non-empty challenge/solution, >=1 safe action link, 2–3 metrics, 3 sandbox nodes for `'micro-interaction-sandbox'`, 4 workshop tools with integer `stars >= 0` and safe URLs, and valid collaboration bridge) in `src/features/projects/domain/projectsValidation.ts`
- [ ] T003 [P] Implement pure filtering and count helpers (`filterFeaturedProjects`, `computeTotalArtifactsCount`) in `src/features/projects/domain/projectsFilter.ts`
- [ ] T004 Define `ProjectsRepository` port and `GetProjectsViewResult` (`ok` | `error` with `'VALIDATION_ERROR' | 'STORAGE_ERROR'`) in `src/features/projects/application/projectsRepository.ts`
- [ ] T005 Implement `getProjectsView` use case calling `repository.loadCatalog()`, validating via `validateProjectsCatalog()`, and mapping `ProjectsValidationError` to `'VALIDATION_ERROR'` and unexpected errors to `'STORAGE_ERROR'` (zero internal stack traces exposed) in `src/features/projects/application/getProjectsView.ts`
- [ ] T006 [P] Define the complete Spanish Atelier Digital projects catalog data matching Stitch screen `Proyectos & Artefactos de Taller` (hero context `"01 / Índice de Artefactos y Sistemas"` · `"Víctor Auñón Atelier"`, headline with `"propósito y paciencia"`, 5 filter tabs, 3 featured case studies: Kroma Engine, Atelier Notes, Vectra UI with safe internal/GitHub links, `"02 / Experimentos y Código Abierto"` + 4 open-source micro-tools `fast-canvas-recorder`, `minimal-crdt`, `caustic-shader-glsl`, `sqlite-opfs-starter`, and Collaboration Bridge with current availability) in `src/features/projects/infrastructure/projectsCatalogData.ts`
- [ ] T007 Implement `staticProjectsRepository` adapter combining `projectsCatalogData` with `env.SERVICES_BOOKING_URL` from `src/config/env.ts` in `src/features/projects/infrastructure/staticProjectsRepository.ts`
- [ ] T008 Create server composition root `loadProjectsView()` wiring `staticProjectsRepository` into `getProjectsView` (preventing `app/proyectos/*.tsx` from importing `infrastructure/`) in `lib/projectsView.ts`
- [ ] T009 [P] Add unit tests covering domain invariants, URL safety, pure category filtering, dynamic artifact count, and `getProjectsView` use case (`ok` / `VALIDATION_ERROR` / `STORAGE_ERROR`) in `__tests__/projectsDomain.test.ts` and `__tests__/getProjectsView.test.ts`

**Checkpoint**: Domain, Application, and Infrastructure layers are complete and unit-tested independently of UI.

---

## Phase 2: User Story 1 — Cabecera Editorial, Animaciones de Entrada y Navegación Activa (Priority: P1) 🎯 MVP

**Goal**: Deliver the `/proyectos` route with Atelier Digital opening header, `/services`-parity entry animations (`ReadingHorizon`, `.atelier-rule-draw`, `.atelier-editorial-focus`, `ScrollReveal`), resilient error/loading boundaries, and active global navigation (`FR-001`–`FR-004`, `FR-010`, `FR-011`).

**Independent Test**: Click `"Proyectos"` in desktop header or mobile drawer to land on `/proyectos`; verify `"Proyectos"` has `aria-current="page"`, the hero header + animated hairline rule + italic emphasis + `ReadingHorizon` render cleanly, and error/loading states work without stack traces or `CLS`.

- [ ] T010 [P] [US1] Create `ProjectsErrorState` component rendering a controlled Atelier Digital degraded error state with Spanish message, optional retry button, and fallback `<Link href="/contact">` link (zero stack traces) in `src/features/projects/ui/ProjectsErrorState.tsx`
- [ ] T011 [P] [US1] Create `ProjectFilterBar` client component rendering the 5 minimalist filter tabs (`role="group"`, `aria-label="Filtrar proyectos por categoría"`, `aria-pressed={active}`) with the dynamic `totalArtifactsCount` badge on `"Todos los artefactos"` in `src/features/projects/ui/ProjectFilterBar.tsx`
- [ ] T012 [P] [US1] Create `ProjectsHeroHeader` component rendering the top context bar (`"01 / Índice de Artefactos y Sistemas"` · `"Víctor Auñón Atelier"`) with `.atelier-rule-draw`, serif `<h1>` with `.atelier-editorial-focus` on `"propósito y paciencia"`, lead copy, and `<ProjectFilterBar />` in `src/features/projects/ui/ProjectsHeroHeader.tsx`
- [ ] T013 [P] [US1] Update `"Proyectos"` navigation item in `components/Header/HeaderNav.tsx` from `{ href: '/#proyectos', matchPath: null }` to `{ href: '/proyectos', matchPath: '/proyectos' }` (updating `__tests__/Header.test.tsx` only if an assertion expects `/#proyectos`)
- [ ] T014 [US1] Create App Router delivery layer: metadata (`canonical: /proyectos`) in `app/proyectos/layout.tsx`, thin Server Component invoking `loadProjectsView()` in `app/proyectos/page.tsx`, client error boundary in `app/proyectos/error.tsx`, and CLS-safe loading skeleton in `app/proyectos/loading.tsx`

---

## Phase 3: User Story 2 — Exploración y Filtrado de Casos de Estudio Destacados (Priority: P1)

**Goal**: Deliver the 3 in-depth editorial case studies (**Kroma Engine**, **Atelier Notes**, **Vectra UI**) with interactive filtering, editorial empty state + reset action, all 3 visual panel variants (SVG telemetry, CLS-safe image fallback, tactile 3-node micro-interaction sandbox), and quantified metrics (`FR-005`, `FR-006`, `FR-009`, `FR-011`).

**Independent Test**: Toggle every filter tab by mouse and keyboard; verify Kroma Engine SVG telemetry (`120.0 FPS`, `Meta 8.3ms`), Atelier Notes image fallback on error (`CLS = 0`), Vectra UI 3-node tactile sandbox (`Elastic Spring`, `Damped Motion`, `Inertial Snap`), and editorial empty state with `"Ver todos los artefactos"` reset on categories with 0 featured case studies.

- [ ] T015 [P] [US2] Create `ProjectMetricsGrid` component rendering 2- or 3-column quantified metric cards with semantic tone (`primary`, `secondary`, `neutral`) and optional crossed-out `previousValue` baseline (`45 KB`) in `src/features/projects/ui/ProjectMetricsGrid.tsx`
- [ ] T016 [P] [US2] Create `FrameTelemetryVisual` component rendering Kroma Engine's `"Telemetría de Frames (60s Sostenidos)"` panel with `120.0 FPS`, accessible inline SVG latency curve, `Meta 8.3ms`, `Hilo Secundario (Worker)`, and `Garbage Collection: 0ms` in `src/features/projects/ui/FrameTelemetryVisual.tsx`
- [ ] T017 [P] [US2] Create `EditorialImageVisual` client component rendering Atelier Notes' fixed-height (`h-56`) visual container with graceful `onError` fallback to `.atelier-card-fallback` + typographic monogram while preserving `Local OPFS Persistence` and `E2EE Peer-to-Peer` overlay badges (`CLS = 0`) in `src/features/projects/ui/EditorialImageVisual.tsx`
- [ ] T018 [P] [US2] Create `MicroInteractionSandbox` client component rendering Vectra UI's `"Demostración de Micro-Interacción"` (`Zero-Dep`) panel with 3 keyboard/pointer-operable tactile nodes (`Elastic Spring`, `Damped Motion`, `Inertial Snap`), `.atelier-pressable` physical response, and polite `aria-live` status note respecting `prefers-reduced-motion` in `src/features/projects/ui/MicroInteractionSandbox.tsx`
- [ ] T019 [US2] Create `ProjectVisualPanel` dispatcher component switching cleanly on `visual.kind` (`telemetry` | `editorial-image` | `micro-interaction-sandbox`) in `src/features/projects/ui/ProjectVisualPanel.tsx`
- [ ] T020 [US2] Create `FeaturedProjectCard` component rendering the 12-column editorial case study card (discipline/stack/period/status metadata, `<h2>`, `"Desafío de ingeniería"` & `"Solución arquitectónica"` callouts, validated action links, `<ProjectVisualPanel />`, and `<ProjectMetricsGrid />`) with `.atelier-hover-shell` / `.atelier-hover-surface` elevation in `src/features/projects/ui/FeaturedProjectCard.tsx`
- [ ] T021 [US2] Create `FeaturedProjectsSection` component rendering the filtered list of `<FeaturedProjectCard />` items and an accessible editorial empty state with `"Ver todos los artefactos"` reset button when a filter yields 0 featured projects in `src/features/projects/ui/FeaturedProjectsSection.tsx`

---

## Phase 4: User Story 3 — El Laboratorio del Taller: Micro-herramientas y Experimentos Abiertos (Priority: P2)

**Goal**: Deliver section `"02 / Experimentos y Código Abierto — El Taller de Pruebas"` with the 4-column responsive Bento grid of open-source micro-tools (`FR-007`).

**Independent Test**: Verify the section header and 4 Bento cards (`fast-canvas-recorder`, `minimal-crdt`, `caustic-shader-glsl`, `sqlite-opfs-starter`) render with stack badge, star count, monospace title, description, and safe external link across 1/2/4 columns.

- [ ] T022 [P] [US3] Create `WorkshopToolCard` component rendering a single open-source micro-tool card (stack badge, star icon + count, monospace `<h3>`, concise description, validated external action link) with `.atelier-hover-shell` / `.atelier-hover-surface` choreography in `src/features/projects/ui/WorkshopToolCard.tsx`
- [ ] T023 [US3] Create `WorkshopToolsSection` component rendering `"02 / Experimentos y Código Abierto · El Taller de Pruebas"` (`"Micro-herramientas de autor y shaders"`) and the responsive 4-column Bento grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-4`) in `src/features/projects/ui/WorkshopToolsSection.tsx`

---

## Phase 5: User Story 4 — Puente para Clientes y Fundadores & Composición Completa (Priority: P2)

**Goal**: Deliver the closing `"Colaboración de Alto Impacto"` bridge banner and compose the complete `EditorialProjectsView` with `ReadingHorizon` and `ScrollReveal` wrapping every section below the hero (`FR-003`, `FR-008`).

**Independent Test**: Verify `EditorialProjectsView` renders `ReadingHorizon`, `ProjectsHeroHeader`, and `ScrollReveal`-wrapped `FeaturedProjectsSection`, `WorkshopToolsSection`, and `CollaborationBridgeSection`, with CTAs linking to `/services` and `/contact` (or validated booking URL).

- [ ] T024 [P] [US4] Create `CollaborationBridgeSection` component rendering `"Colaboración de Alto Impacto"`, live availability label, headline, copy, primary CTA -> `/services`, secondary CTA -> `/contact` (or validated booking URL), and trust footnote `"Trato directo de ingeniero a fundador · Acuerdo NDA previo"` in `src/features/projects/ui/CollaborationBridgeSection.tsx`
- [ ] T025 [US4] Create `EditorialProjectsView` client orchestrator composing `<ReadingHorizon />`, `<ProjectsHeroHeader />` with active filter state, and `<ScrollReveal>`-wrapped `<FeaturedProjectsSection />`, `<WorkshopToolsSection />`, and `<CollaborationBridgeSection />` in `src/features/projects/ui/EditorialProjectsView.tsx`

---

## Phase 6: Component Tests & Verification

**Purpose**: End-to-end component test coverage and deterministic quality gate verification (without running `next build`).

- [ ] T026 [P] Add component tests covering full rendering of `/proyectos` sections, dynamic total count badge (`7`), category filtering & empty state reset, Atelier Notes image error fallback, Vectra UI 3-node tactile sandbox keyboard/pointer interaction, Collaboration Bridge links, and `ProjectsErrorState` in `__tests__/EditorialProjectsView.test.tsx`
- [ ] T027 Run `vp check` and `vp test --run` to verify formatting, linting, strict TypeScript types, Clean Architecture boundaries, and 100% passing test suite [verify:quality]

---

## Dependencies & Execution Order

- **Phase 1 (Foundational)**: `T001`–`T003` [P] → `T004` → `T005`; `T006` [P] → `T007` → `T008`; `T009` verifies Phase 1.
- **Phase 2 (US1 — MVP)**, **Phase 3 (US2)**, **Phase 4 (US3)**, **Phase 5 (US4)**: All UI leaf components (`T010`–`T013`, `T015`–`T018`, `T022`, `T024`) can be built in parallel once Phase 1 is complete, then composed via `T019`–`T021`, `T023`, `T025`, and `T014`.
- **Phase 6**: `T026` component tests → `T027` `[verify:quality]`.

## Implementation Strategy

- **MVP First**: Phase 1 + Phase 2 + Phase 3 deliver the working `/proyectos` route, active nav, entry animations, and interactive featured case studies.
- **Complete Delivery**: Phases 4–6 complete the Workshop Tools Bento grid, Collaboration Bridge, and full unit + component test verification.
