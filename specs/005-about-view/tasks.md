# Tasks: Vista Editorial Sobre Mí & Trayectoria (`005-about-view`)

**Input**: Design documents from `specs/005-about-view/`
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [data-model.md](./data-model.md), [contracts/about-view-contract.md](./contracts/about-view-contract.md)

## Phase 1: Domain, Application & Infrastructure

- [ ] T001 Create pure domain types in `src/features/about/domain/aboutTypes.ts`
- [ ] T002 Implement deterministic domain invariants & URL/portrait validators in `src/features/about/domain/aboutValidation.ts`
- [ ] T003 Define repository port in `src/features/about/application/aboutRepository.ts`
- [ ] T004 Implement `getAboutView` use case in `src/features/about/application/getAboutView.ts`
- [ ] T005 Author verified LinkedIn profile, manifesto, timeline, toolbox & connection bridge copy in `my-voice` style in `src/features/about/infrastructure/aboutProfileData.ts`
- [ ] T006 Implement `StaticAboutRepository` adapter in `src/features/about/infrastructure/staticAboutRepository.ts`
- [ ] T007 Create composition root & shared metadata helper in `lib/aboutView.ts`

## Phase 2: Atomic UI Components (`src/features/about/ui/`)

- [ ] T008 [P] Implement `AboutPortraitCard.tsx` using `/images/aboutme/recorte_cuadrado_lavanda.jpg` with `CLS = 0` editorial fallback
- [ ] T009 [P] Implement `AboutHeroSection.tsx` with `.atelier-rule-draw`, `.atelier-editorial-focus`, drop-cap bio, availability pill, location & portrait
- [ ] T010 [P] Implement `ManifestoCard.tsx` and `ManifestoSection.tsx` (2x2 grid of 4 principles)
- [ ] T011 [P] Implement `CareerMilestoneItem.tsx` and `CareerTimelineSection.tsx` (vertical timeline of 4 verified milestones)
- [ ] T012 [P] Implement `ToolboxShelfCard.tsx` and `ToolboxSection.tsx` (3 shelves × 4 numbered tools)
- [ ] T013 [P] Implement `ConnectionBridgeCard.tsx` and `ConnectionBridgeSection.tsx` (Clients → `/services`, Community → GitHub + LinkedIn)
- [ ] T014 [P] Implement `AboutLoadingSkeleton.tsx` and `AboutErrorState.tsx`
- [ ] T015 Compose top-level `EditorialAboutView.tsx` with `ReadingHorizon` and `ScrollReveal`

## Phase 3: Dual Delivery Routes & Global Navigation

- [ ] T016 Create thin App Router delivery files under `app/sobre-mi/{layout,page,loading,error}.tsx`
- [ ] T017 Update `app/about/{layout,page,loading,error}.tsx` to render the exact same view with `canonical: /sobre-mi`
- [ ] T018 Update `components/Header/HeaderNav.tsx` (`href="/sobre-mi"`, active match for `['/sobre-mi', '/about']`) and `components/Footer/Footer.tsx` (`/sobre-mi` + real LinkedIn `angelaunon` URL)

## Phase 4: Test Suites & Verification

- [ ] T019 [P] Add domain validation & `my-voice` invariant tests in `__tests__/aboutDomain.test.ts`
- [ ] T020 [P] Add application use-case tests in `__tests__/getAboutView.test.ts`
- [ ] T021 [P] Add UI rendering, dual-route nav active state, portrait fallback & accessibility tests in `__tests__/EditorialAboutView.test.tsx`
- [ ] T022 Run static quality, lint, types, tests, env-config & ghost-class guards [verify:quality]
