# Tasks: Atelier Digital Home & Design System

**Input**: Design documents from `specs/001-atelier-digital-home/`
**Prerequisites**: `plan.md`, `spec.md`, `data-model.md`

## Phase 1: Design System Foundation (US1)

- [ ] T001 [US1] Configure Newsreader, Epilogue, and JetBrains Mono fonts while preserving `openSans` in `app/fonts.ts`
- [ ] T002 [US1] Integrate Atelier Digital `@theme` tokens, typography rules, reduced-motion, and ambient glow in `app/globals.css`
- [ ] T003 [US1] Update root layout shell with Atelier Digital font variables, canvas, and ambient lighting in `app/layout.tsx`
- [ ] T004 [P] [US1] Redesign Header component with Atelier Digital aesthetic while preserving existing navigation contract in `components/Header/Header.tsx`
- [ ] T005 [P] [US1] Redesign Footer component with Atelier Digital aesthetic, colophon, and legal links in `components/Footer/Footer.tsx`

## Phase 2: Editorial Domain & Metadata Support (US2)

- [ ] T006 [US2] Extend `PostMetadata` with optional `category` and `status` fields in `types/Post.ts` and parse them in `lib/mdx.ts`
- [ ] T007 [P] [US2] Implement pure editorial category resolution, grouping, and Spanish date formatting in `src/features/home/domain/editorialCategory.ts`
- [ ] T008 [P] [US2] Add unit tests for editorial domain logic in `__tests__/editorialCategory.test.ts`

## Phase 3: Editorial Home UI Components (US2 & US4)

- [ ] T009 [P] [US2] Create `TopicFilterBar` component in `src/features/home/ui/TopicFilterBar.tsx`
- [ ] T010 [P] [US2] Create `EditorialHero` component in `src/features/home/ui/EditorialHero.tsx`
- [ ] T011 [P] [US2] Create `EditorialArticleCard` component in `src/features/home/ui/EditorialArticleCard.tsx`
- [ ] T012 [P] [US2] Create `EditorialProjectCard` component with Atelier Digital fallback cover in `src/features/home/ui/EditorialProjectCard.tsx`
- [ ] T013 [US2] Create `EditorialCategorySection` component in `src/features/home/ui/EditorialCategorySection.tsx`
- [ ] T014 [P] [US4] Create `ServicesShowcase` component in `src/features/home/ui/ServicesShowcase.tsx`
- [ ] T015 [P] [US4] Create `PeriodicDispatch` client component with validation and confirmation state in `src/features/home/ui/PeriodicDispatch.tsx`
- [ ] T016 [US2] Compose `EditorialHome` in `src/features/home/ui/EditorialHome.tsx` and wire it in `app/page.tsx`
- [ ] T017 [US2] Add component tests for `EditorialHome` (filtering, empty state, cards, dispatch form) in `__tests__/EditorialHome.test.tsx`

## Phase 4: Dev Seed Script (US3)

- [ ] T018 [P] [US3] Create 6-article categorized seed manifest and MDX renderer in `src/features/home/domain/seedManifest.ts`
- [ ] T019 [US3] Implement idempotent seed and clean use case with FS port in `src/features/home/application/seedEditorialPosts.ts`
- [ ] T020 [US3] Implement Node FS adapter in `src/features/home/infrastructure/nodeSeedFileSystem.ts` and CLI script in `scripts/seed-posts.mjs`
- [ ] T021 [US3] Register `seed:posts` and `seed:posts:clean` scripts in `package.json` via `npm pkg set` and add unit tests in `__tests__/seedEditorialPosts.test.ts`

## Phase 5: Verification & Polish

- [ ] T022 Run seed script to populate dev articles and verify full quality gate (`vp check`, `vp test`, architecture boundaries, env guard) [verify:quality]
