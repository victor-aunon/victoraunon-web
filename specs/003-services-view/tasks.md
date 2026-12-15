# Tasks: Vista Editorial de Servicios y Tarifas (Atelier Digital)

**Input**: Design documents from `specs/003-services-view/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/services-view-contract.md`, `quickstart.md`, `runtime.json`

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Maps task to its User Story (`[US1]`, `[US2]`, `[US3]`, `[US4]`)
- Verification tasks are tagged with `[verify:<gate>]` and derived automatically by the gate ledger (never hand-ticked).

---

## Phase 1: Setup & Typed Configuration

**Purpose**: Extend centralized typed environment configuration so optional external booking URLs are never read via `process.env` outside `src/config/env.ts` (`AGENTS.md` §2, `FR-010`, `FR-011`).

- [x] T001 Add optional `SERVICES_BOOKING_URL: string` to `Env` and `parseEnv` (reading `NEXT_PUBLIC_SERVICES_BOOKING_URL` or `SERVICES_BOOKING_URL`, defaulting to `''`) in `src/config/env.ts` and add unit coverage in `__tests__/env.test.ts` (without altering existing assertions)

---

## Phase 2: Foundational — Clean Architecture Slice (Domain, Application & Infrastructure)

**Purpose**: Pure domain entities & invariant validators, repository port, `getServicesView` use case, static Spanish Atelier Digital catalog repository, and server composition root. Blocks all UI user stories.

**⚠️ CRITICAL**: Strictly respect unidirectional Clean Architecture boundaries (`vite.config.ts`) and function limits (`<= 50` lines, cyclomatic complexity `<= 10`, max depth `<= 3`, max params `<= 4`).

- [x] T002 [P] Define pure readonly domain entities and value objects (`AvailabilityStatus` `'disponible' | 'limitado' | 'completo'`, `AtelierAvailability`, `CraftsmanshipPillar`, `ServiceModality`, `ExecutionStep`, `FitCriterionGroup`, `FaqEntry`, `DirectContactProfile`, `ServicesViewModel`, `ServicesDomainError`) in `src/features/services/domain/servicesTypes.ts`
- [x] T003 [P] Implement pure domain validators (`isValidEmail` matching `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`, `resolveBookingUrl` allowing `/contact` or safe relative `/...` without `//` or valid `https://` URL and falling back to `'/contact'` on empty/malformed/`javascript:`/`data:`/`http://`, `isAvailabilityPulsing` returning `status !== 'completo'`, and `validateServicesViewModel` enforcing exact cardinalities: 3 pillars, 4 modalities × 4 non-empty deliverables with `<= 1` featured, 4 sequential steps `'01'..'04'`, 1 `'positive'` + 1 `'negative'` fit group with 4 items each, and 5 FAQs with unique IDs) in `src/features/services/domain/servicesValidation.ts`
- [x] T004 Define `ServicesRepository` port, `ServicesRepositoryReadResult`, and `GetServicesViewResult` (`ok` | `error` with `'storage_error' | 'validation_error'`) in `src/features/services/application/servicesRepository.ts`
- [x] T005 Implement `getServicesView` use case calling `repository.readCatalog()`, catching repository rejections as `'storage_error'`, validating via `validateServicesViewModel()`, and mapping `ServicesDomainError` to `'validation_error'` (zero internal stack traces exposed) in `src/features/services/application/getServicesView.ts`
- [x] T006 [P] Define the complete Spanish Atelier Digital services catalog data (context header `"Para Clientes & Fundadores — Oferta de Consultoría"` / `"Tarifario & Modalidades N° 03"`, live `AtelierAvailability`, 3 pillars, 4 modalities A–D with Modality B featured as `"Modalidad más demandada"` and 4 concrete deliverables each, 4 execution steps `01`–`04`, symmetric 2×4 fit criteria, 5 operational FAQs initialized `defaultOpen: false`, and `DirectContactProfile` with `hola@victoraunon.com`, EU billing/EUR/USD/Stablecoins/NDA notes, `"Víctor Auñón"`, `"Ingeniero & Consultor Principal"`, `"BASE: ESPAÑA (CET)"`, portrait URL, and `"VA"` initials) in `src/features/services/infrastructure/servicesCatalogData.ts`
- [x] T007 Implement `staticServicesRepository` adapter combining `servicesCatalogData` with `env.SERVICES_BOOKING_URL` from `src/config/env.ts` in `src/features/services/infrastructure/staticServicesRepository.ts`
- [x] T008 Create server composition root `loadServicesView()` wiring `staticServicesRepository` into `getServicesView` (preventing `app/services/*.tsx` from importing `infrastructure/`) in `lib/servicesView.ts`
- [x] T009 [P] Add unit tests covering domain invariants (`INV-01`–`INV-09`, unsafe URL rejection, availability pulse rule, cardinality errors), `getServicesView` use case (`ok` / `storage_error` / `validation_error`), and `staticServicesRepository` env wiring in `__tests__/servicesDomain.test.ts`, `__tests__/getServicesView.test.ts`, and `__tests__/staticServicesRepository.test.ts`

**Checkpoint**: Domain, Application, and Infrastructure layers are complete and unit-tested independently of UI.

---

## Phase 3: User Story 1 — Cabecera Editorial, Disponibilidad en Vivo, Principios de Trabajo y Navegación (Priority: P1) 🎯 MVP

**Goal**: Deliver the `/services` route with Atelier Digital opening header, live `"Estado del Atelier"` card, `"01 / Principios Fundacionales"` 3-pillar grid, resilient error/loading boundaries, and active global navigation + home CTA wiring (`FR-001`–`FR-004`, `FR-013`).

**Independent Test**: Click `"Servicios"` in the header or `"Ver servicios y disponibilidad"` on `/` to land on `/services`; verify `"Servicios"` is highlighted as active (`aria-current="page"`), the hero header + `"Estado del Atelier"` card (`disponible`/`limitado`/`completo`, `< 24h laborables`, NDA) and 3 pillars render cleanly at 1280px/768px/375px with 0px overflow, and simulate a catalog failure to verify the controlled degraded error state with retry and `/contact` link.

- [x] T010 [P] [US1] Create `AvailabilityBadge` component synchronizing semantic status colors (`disponible` -> `secondary`, `limitado` -> `primary`, `completo` -> `outline`) and live pulse indicator (disabled when `status === 'completo'` or `prefers-reduced-motion`) for `'header'` and `'compact'` variants in `src/features/services/ui/AvailabilityBadge.tsx`
- [x] T011 [P] [US1] Create `ServicesHeroHeader` component rendering the top context bar (`"Para Clientes & Fundadores — Oferta de Consultoría"` and `"Tarifario & Modalidades N° 03"`), italic-accented serif `<h1>`, lead copy, and `"Estado del Atelier"` card with `<AvailabilityBadge variant="header" />`, `"< 24h laborables"`, and NDA guarantee in `src/features/services/ui/ServicesHeroHeader.tsx`
- [x] T012 [P] [US1] Create `CraftsmanshipPillars` component rendering `"01 / Principios Fundacionales — Por qué este modelo de trabajo"` with 3 pillar cards (semantic Lucide icon, title, description, closing tag) in a responsive `grid-cols-1 md:grid-cols-3` layout in `src/features/services/ui/CraftsmanshipPillars.tsx`
- [x] T013 [P] [US1] Create `ServicesErrorState` component rendering a controlled Atelier Digital degraded error state with Spanish message, optional retry button, and fallback `<Link href="/contact">` link (zero stack traces) in `src/features/services/ui/ServicesErrorState.tsx`
- [x] T014 [US1] Create initial `EditorialServicesView` shell composing `ServicesHeroHeader` and `CraftsmanshipPillars` in `src/features/services/ui/EditorialServicesView.tsx`
- [x] T015 [US1] Create App Router delivery layer: metadata in `app/services/layout.tsx`, thin Server Component invoking `loadServicesView()` in `app/services/page.tsx`, client error boundary in `app/services/error.tsx`, and CLS-safe loading skeleton in `app/services/loading.tsx`
- [x] T016 [P] [US1] Create client `HeaderNav` component (`'use client'`, using `usePathname() ?? '/'` safely for tests) highlighting active routes (`aria-current="page"` + `text-primary font-medium`) for desktop and mobile variants in `components/Header/HeaderNav.tsx` and update `components/Header/Header.tsx` to route `"Servicios"` to `/services`
- [x] T017 [P] [US1] Update primary CTA `"Ver servicios y disponibilidad"` href from `/contact` to `/services` in `src/features/home/ui/ServicesShowcase.tsx`

**Checkpoint**: User Story 1 (MVP) is live on `/services`, reachable in 1 click from navigation and home, with active nav state and resilient error/loading states.

---

## Phase 4: User Story 2 — Exploración y Selección de Modalidades de Contratación (Priority: P1)

**Goal**: Deliver `"02 / Tarifas Transparentes — Modelos de Contratación"` with Modalities A–D, 4 concrete deliverables per card, highlighted Modality B (`"Modalidad más demandada"`), and sticky-header-safe anchor CTAs to `#contacto-directo` (`FR-005`, `FR-006`).

**Independent Test**: Inspect `"02 / Tarifas Transparentes"` at 1280px (4 cols), 768px (2 cols), and 375px (1 col); verify Modality B stands out with `"Modalidad más demandada"`, elevated surface, and primary accent CTA, and verify clicking any CTA scrolls to `#contacto-directo`.

- [x] T018 [P] [US2] Create `ModalityCard` component rendering modality code (`Modalidad A`..`D`), optional `"Modalidad más demandada"` badge (omitted cleanly when absent), title, summary, 4 concrete deliverables, and `<a href="#contacto-directo">` CTA with primary accent styling on `featured === true` in `src/features/services/ui/ModalityCard.tsx`
- [x] T019 [US2] Create `ServiceModalitiesSection` component rendering `"02 / Tarifas Transparentes — Modelos de Contratación"`, fixed-price intro copy, and responsive `grid-cols-1 md:grid-cols-2 xl:grid-cols-4` of `<ModalityCard />` items in `src/features/services/ui/ServiceModalitiesSection.tsx`
- [x] T020 [US2] Compose `ServiceModalitiesSection` into `src/features/services/ui/EditorialServicesView.tsx`

**Checkpoint**: User Stories 1 and 2 deliver the complete commercial core of `/services`.

---

## Phase 5: User Story 3 — Metodología de Ejecución, Criterios de Encaje y Preguntas Frecuentes (Priority: P2)

**Goal**: Deliver `"03 / Metodología de Ejecución"` (4 chronological steps `01`–`04`), `"04 / Calificación de Interés"` (symmetric 2×4 fit matrix), and `"05 / Claridad Operativa"` (5 accessible collapsible FAQs initialized collapsed) (`FR-007`, `FR-008`, `FR-009`).

**Independent Test**: Verify 4 numbered steps with duration/deadline/cadence/warranty footers, 2 symmetric columns of 4 positive vs. 4 negative criteria, and toggle all 5 FAQs independently via pointer and keyboard (`Enter`/`Space`) checking `aria-expanded` and `aria-controls`.

- [x] T021 [P] [US3] Create `ExecutionMethodologySection` component rendering `"03 / Metodología de Ejecución — Qué esperar al trabajar conmigo"` with 4 numbered cards (`01`–`04`), descriptions, and footer labels (`DURACIÓN: 30 MINUTOS`, `PLAZO: 48 HORAS`, `CADENCIA: SEMANAL`, `GARANTÍA: 30 DÍAS`) in `src/features/services/ui/ExecutionMethodologySection.tsx`
- [x] T022 [P] [US3] Create `FitCriteriaSection` component rendering `"04 / Calificación de Interés — Criterios de Selección Mutua"` as a symmetric `grid-cols-1 md:grid-cols-2` matrix distinguishing `"Encajamos a la perfección si:"` (positive `secondary` indicator + 4 numbered items) vs. `"No soy tu opción ideal si:"` (alert `tertiary` indicator + 4 numbered items) in `src/features/services/ui/FitCriteriaSection.tsx`
- [x] T023 [P] [US3] Create `FaqAccordion` client component (`'use client'`) rendering `"05 / Claridad Operativa — Preguntas Frecuentes"` with all 5 FAQs initially collapsed (`openIds` empty `Set`), native `<button type="button">` triggers with `aria-expanded`, `aria-controls="faq-panel-{id}"`, keyboard `Enter`/`Space` support, and rotating chevron respecting `motion-reduce:transition-none` in `src/features/services/ui/FaqAccordion.tsx`
- [x] T024 [US3] Compose `ExecutionMethodologySection`, `FitCriteriaSection`, and `FaqAccordion` into `src/features/services/ui/EditorialServicesView.tsx`

**Checkpoint**: Visitors can evaluate process, mutual fit, and operational FAQs end-to-end.

---

## Phase 6: User Story 4 — Bloque de Contacto Directo y Sello Editorial del Autor (Priority: P2)

**Goal**: Deliver the closing `"Atelier Directo — Conversemos sobre tu visión técnica."` block with `mailto:hola@victoraunon.com`, validated `"Agendar llamada de 20 min"` CTA (`/contact` or validated `https://`), EU billing/currency/NDA notes, and the Author personal seal card with `VA` portrait fallback (`CLS = 0`) and synchronized availability (`FR-010`, `FR-012`, `FR-014`).

**Independent Test**: Scroll to `#contacto-directo` (confirming `scroll-mt-28` clears the sticky header), verify email and booking CTAs, simulate portrait `onError` to verify `VA` initials badge preserves exact `w-14 h-14` geometry, and verify availability status matches the opening header across `'disponible'`, `'limitado'`, and `'completo'`.

- [x] T025 [P] [US4] Create `AuthorPortrait` client component (`'use client'`) rendering a fixed `w-14 h-14` (`56×56`, `CLS = 0`) portrait `<img>` with `onError` fallback to a typographic `VA` initials badge preserving identical container dimensions in `src/features/services/ui/AuthorPortrait.tsx`
- [x] T026 [US4] Create `DirectContactSection` component with `id="contacto-directo"` and `scroll-mt-28`, primary `mailto:` CTA, secondary `"Agendar llamada de 20 min"` CTA (internal `<Link href="/contact">` or external `<a target="_blank" rel="noopener noreferrer">` when `bookingIsExternal`), EU billing/currency/NDA notes, and Author personal seal card composing `<AuthorPortrait />` and `<AvailabilityBadge variant="compact" />` in `src/features/services/ui/DirectContactSection.tsx`
- [x] T027 [US4] Compose `DirectContactSection` into `src/features/services/ui/EditorialServicesView.tsx` and add comprehensive UI component tests covering all 7 sections, Modality B highlight, FAQ initial collapsed state + pointer/keyboard ARIA toggling, `AuthorPortrait` `onError` `VA` fallback, synchronized availability (`disponible`/`limitado`/`completo` with pulse disabled on `completo`), `ServicesErrorState` retry/fallback, and `HeaderNav` active state on `/services` in `__tests__/EditorialServicesView.test.tsx`

**Checkpoint**: All 4 user stories and resilience scenarios are implemented and covered by automated unit and component tests.

---

## Phase 7: Polish & Verification Gates

**Purpose**: Automated quality, architecture, env-config, test, and visual/accessibility verification.

- [ ] T028 Run full quality gate (`vp check`, `vp test --run`, Clean Architecture boundary check, typed env config guard, zero regressions on `__tests__/Header.test.tsx` and `__tests__/EditorialHome.test.tsx`) via `bash .specify/scripts/bash/check-quality-gate.sh --skip-build` [verify:quality]
- [ ] T029 Verify Atelier Digital design tokens, WCAG AA contrast, keyboard navigation, `prefers-reduced-motion`, `CLS = 0`, and `0px` horizontal overflow at 1280px, 768px, and 375px [verify:design]

---

## Dependencies & Execution Order

- **Phase 1 (`T001`)** → blocks **Phase 2 (`T007`)** (env field needed by `staticServicesRepository`)
- **Phase 2 (`T002`–`T009`)** → blocks **Phases 3, 4, 5, 6**
  - Parallelizable inside Phase 2: `T002`, `T003`, `T006` (different files); then `T004` → `T005`, `T007` → `T008`; then `T009`
- **Phase 3 (US1 — MVP, `T010`–`T017`)** → establishes `/services` route, `EditorialServicesView.tsx`, and global navigation/CTA wiring (`T010`–`T013`, `T016`, `T017` run in parallel)
- **Phase 4 (US2, `T018`–`T020`)**, **Phase 5 (US3, `T021`–`T024`)**, **Phase 6 (US4, `T025`–`T027`)** → each builds independent UI section components in parallel (`[P]`) before composing into `EditorialServicesView.tsx`
- **Phase 7 (`T028`–`T029`)** → runs after all implementation tasks are complete

## Implementation Strategy

- **MVP First**: Complete Phases 1–3 (`T001`–`T017`) to ship a working, resilient `/services` route linked from global nav and home with hero, availability card, and 3 foundational pillars.
- **Incremental Delivery**: Add US2 (4 modalities), US3 (methodology, fit matrix, FAQ accordion), and US4 (direct contact + author seal + full UI test suite), verifying `check-quality-gate.sh --skip-build` after each task.
