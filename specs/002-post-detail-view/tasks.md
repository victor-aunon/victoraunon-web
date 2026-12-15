# Tasks: Vista Editorial de Detalle de Artículo (Atelier Digital)

**Input**: Design documents from `specs/002-post-detail-view/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/post-detail-contract.md`, `quickstart.md`

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Maps task to its User Story (`[US1]`, `[US2]`, `[US3]`, `[US4]`)
- Verification tasks are tagged with `[verify:<gate>]` and derived automatically by the gate ledger (never hand-ticked).

---

## Phase 1: Setup & Metadata Schema

**Purpose**: Extend shared post metadata types and MDX frontmatter parsing while keeping 100% backwards compatibility with existing articles (`FR-012`).

- [x] T001 Extend `PostMetadata` with optional enriched editorial fields (`titleEmphasis?`, `notebookNumber?`, `authorRole?`, `authorAvatar?`, `architectureDiagram?`, `repository?`) in `types/Post.ts`
- [x] T002 Parse optional enriched frontmatter fields and expose raw markdown body helper (`getRawPostBySlug`) without breaking existing `getPostBySlug`/`getPostMetadataBySlug`/`getAllPostsMetadata` contracts in `lib/mdx.ts`

---

## Phase 2: Foundational — Clean Architecture Slice (Domain, Application & Infrastructure)

**Purpose**: Pure domain logic, repository port, `getPostDetail` use case, MDX repository adapter, and server composition root. Blocks all UI stories.

**⚠️ CRITICAL**: Strictly respect unidirectional Clean Architecture boundaries (`vite.config.ts`) and function limits (<= 50 lines, cyclomatic complexity <= 10, max depth <= 3, max params <= 4).

- [x] T003 [P] Define pure domain types (`AuthorProfile`, `ArchitectureStage`, `ArchitectureDiagram`, `RepositoryReference`, `SocialShareTarget`, `TocEntry`, `RecommendedArticle`, `EditorialPostDetail`) in `src/features/post-detail/domain/postDetailTypes.ts`
- [x] T004 [P] Implement pure domain validators and builders (`isValidPostSlug` matching `^[a-z0-9]+(?:-[a-z0-9]+)*$`, safe `http://`/`https://` URL validation discarding `javascript:`/malformed URLs, `deriveAuthorInitials`, `buildSocialShareTargets` for X/LinkedIn/WhatsApp/Telegram with `encodeURIComponent`, `normalizeArchitectureDiagram` omitting 0-stage diagrams, and `buildEditorialPostDetail`) in `src/features/post-detail/domain/postDetailValidation.ts`
- [x] T005 [P] Implement deterministic level-2 heading (`## `) TOC extractor (`extractTableOfContents` ignoring fenced code blocks, generating `01..NN` indices and `rehype-slug`-compatible anchor IDs) in `src/features/post-detail/domain/tableOfContents.ts`
- [x] T006 [P] Implement `selectRecommendedArticles` (excluding current `slug`, prioritizing same `category` then newest `date`, strictly capped at `[0..2]`) in `src/features/post-detail/domain/recommendedArticles.ts`
- [x] T007 Define `PostDetailRepository` port, `RawPostRecord`, `RepositoryReadResult`, and `GetPostDetailResult` types in `src/features/post-detail/application/postDetailRepository.ts`
- [x] T008 Implement `getPostDetail` use case (validates slug -> `not_found`, reads repository -> `ok` | `not_found` | `storage_error`, validates mandatory `title`/`slug`/`rawBody`, computes TOC and `[0..2]` recommendations) in `src/features/post-detail/application/getPostDetail.ts`
- [x] T009 Implement `mdxPostDetailRepository` adapter mapping `ENOENT` to `{ kind: 'not_found' }` and I/O or parse failures to `{ kind: 'error' }` in `src/features/post-detail/infrastructure/mdxPostDetailRepository.ts`
- [x] T010 Create server composition root (`loadPostDetail`, `loadPostMetadataSafe`) wiring `mdxPostDetailRepository` into `getPostDetail` (so `app/**/*.tsx` never imports `infrastructure/`) in `lib/postDetail.ts`
- [x] T011 [P] Add unit tests covering domain invariants, TOC extraction, `[0..2]` recommendations, social share URL encoding, `getPostDetail` use case, and `mdxPostDetailRepository` error mapping in `__tests__/postDetailDomain.test.ts`, `__tests__/getPostDetail.test.ts`, and `__tests__/mdxPostDetailRepository.test.ts`

**Checkpoint**: Domain, Application, and Infrastructure layers are complete and unit-tested independently of UI.

---

## Phase 3: User Story 1 — Cabecera Editorial, Metadatos, Compartir y Resiliencia 404/Error (Priority: P1) 🎯 MVP

**Goal**: Render the Atelier Digital editorial header with return link, category/notebook badge, italic-emphasis serif headline, excerpt, author metadata bar with initials fallback, accessible Share button, and resilient Next.js App Router 404/error/loading states.

**Independent Test**: Open any published post to verify header hierarchy, author avatar/initials fallback, Share button copying URL with 2s `"¡Enlace copiado!"` `aria-live` feedback (and 3s error fallback), and open a non-existent slug to verify the editorial 404 page without server crashes.

- [x] T012 [P] [US1] Create shared clipboard feedback hook (`useCopyFeedback`: `'idle' | 'copied' | 'error'`, 2000ms reset on copy, 3000ms reset on clipboard rejection, timer cleanup on unmount) in `src/features/post-detail/ui/useCopyFeedback.ts`
- [x] T013 [P] [US1] Create `AuthorAvatar` component (`w-11 h-11` avatar image with `onError` typographic initials badge fallback preserving layout dimensions) in `src/features/post-detail/ui/AuthorAvatar.tsx`
- [x] T014 [P] [US1] Create `ShareArticleButton` component copying `window.location.href` with `aria-live="polite"` feedback (`"¡Enlace copiado!"` 2s / `"No se pudo copiar automáticamente"` 3s) in `src/features/post-detail/ui/ShareArticleButton.tsx`
- [x] T015 [US1] Create `PostHeader` component (`"Volver a todos los artículos"` link to `/`, category badge + optional `notebookNumber`, `<h1>` with italic `titleEmphasis`, excerpt, metadata bar with `AuthorAvatar`, `<time>`, read time, `ShareArticleButton`) in `src/features/post-detail/ui/PostHeader.tsx`
- [x] T016 [US1] Create initial `EditorialPostDetail` shell composing `PostHeader` inside `<article>` with Atelier Digital ambient glow in `src/features/post-detail/ui/EditorialPostDetail.tsx`
- [x] T017 [US1] Harden `generateMetadata` and `Layout` using `loadPostMetadataSafe` and `JSON.stringify` for JSON-LD so unknown/malformed slugs never throw `ENOENT` in `app/posts/[slug]/layout.tsx`
- [x] T018 [US1] Wire thin delivery page invoking `loadPostDetail` (`ok` -> `<EditorialPostDetail />`, `not_found` -> `notFound()`, `storage_error` -> sanitized `Error`) in `app/posts/[slug]/page.tsx`
- [x] T019 [P] [US1] Create Atelier Digital editorial `not-found.tsx` (404 with return link to `/`), recoverable `error.tsx` (retry + return link, zero stack traces), and CLS-safe `loading.tsx` skeleton in `app/posts/[slug]/not-found.tsx`, `app/posts/[slug]/error.tsx`, and `app/posts/[slug]/loading.tsx`

**Checkpoint**: User Story 1 (MVP) is live and resilient across valid slugs, 404 slugs, and storage errors.

---

## Phase 4: User Story 2 — Lectura Asimétrica, Sumario Fijo y Prosa Técnica Enriquecida (Priority: P1)

**Goal**: Deliver the featured architecture schematic visual (or cover fallback), sticky desktop sidebar TOC (`"Sumario del Ensayo"`) with optional `"REPOSITORIO DEL PATRÓN"` card, and enriched MDX prose (numbered headings with sticky-header scroll offset, pull quotes, copyable code blocks, field notes, and comparative metrics panels).

**Independent Test**: Open a multi-section article at 1280px, 768px, and 375px; click TOC entries to verify smooth offset scrolling, copy a code block to verify `"Copiado"` 2s reset, verify `<FieldNote>`, `<MetricsPanel>`, and 3-stage `<ArchitectureVisual>` render with 0px page-level horizontal overflow.

- [x] T020 [P] [US2] Create `ArchitectureVisual` component rendering framed multi-stage architecture schematic (title, version badge, stages with metrics, caption) or cover image fallback (returns `null` when neither exists) in `src/features/post-detail/ui/ArchitectureVisual.tsx`
- [x] T021 [P] [US2] Create `PostSidebarToc` component rendering sticky `"Sumario del Ensayo"`, section count, numbered `01..NN` anchor links, and optional `"REPOSITORIO DEL PATRÓN"` external card (`rel="noopener noreferrer"`) in `src/features/post-detail/ui/PostSidebarToc.tsx`
- [x] T022 [P] [US2] Create `CodeBlock` component with filename/language header bar, `"Copiar código"` -> `"Copiado"` (2s) / error (3s) via `useCopyFeedback` + `aria-live="polite"`, and contained `overflow-x-auto` in `src/features/post-detail/ui/CodeBlock.tsx`
- [x] T023 [P] [US2] Create `FieldNote` editorial callout MDX component with Lucide icon and Atelier Digital surface/border tokens in `src/features/post-detail/ui/FieldNote.tsx`
- [x] T024 [P] [US2] Create `MetricsPanel` comparative metrics MDX component displaying label, optimized value, struck-through baseline (`line-through`), and improvement indicator in `src/features/post-detail/ui/MetricsPanel.tsx`
- [x] T025 [US2] Create `PostMdxContent` client component wrapping `<MDXRemote />` with editorial typography overrides (`h2` with `scroll-mt-28`, `blockquote`, `pre`/`CodeBlock`, responsive `table` scroll wrapper), custom `<FieldNote>` & `<MetricsPanel>`, and legacy `CodeFrame` & `PostImage` in `src/features/post-detail/ui/PostMdxContent.tsx`
- [x] T026 [US2] Integrate `ArchitectureVisual`, 2-column asymmetric grid (`PostSidebarToc` hidden cleanly when `toc.length === 0` and no `repository`), and `PostMdxContent` into `src/features/post-detail/ui/EditorialPostDetail.tsx`

**Checkpoint**: User Stories 1 and 2 deliver the complete enriched technical reading experience.

---

## Phase 5: User Story 3 — Barra de Compartir en Redes Sociales, Lecturas Recomendadas y Consultoría (Priority: P2)

**Goal**: Add the end-of-prose social share bar (X, LinkedIn, WhatsApp, Telegram + Copy Link with cohesive monochrome Atelier Digital icons), the `"Cuaderno de Taller"` recommended readings section (`[0..2]` other articles), and the `"Para Fundadores y Equipos Técnicos"` consultancy CTA linking to `/contact`.

**Independent Test**: Scroll to the end of an article to verify X/LinkedIn/WhatsApp/Telegram share links and Copy Link button, confirm up to 2 recommended cards (excluding current slug, hidden when 0 available), and verify `"Hablemos de tu proyecto"` navigates to `/contact`.

- [x] T027 [P] [US3] Create `SocialShareBar` component (`"¿Te resultó útil este ensayo? Compártelo"`) with X, LinkedIn, WhatsApp, and Telegram links (`target="_blank" rel="noopener noreferrer"`) styled with cohesive monochrome Atelier Digital icons (`text-on-surface-variant` -> `hover:text-primary`, `bg-surface-container-high`, subtle `outline-variant/50` border) plus `"Copiar enlace"` button reusing `useCopyFeedback` in `src/features/post-detail/ui/SocialShareBar.tsx`
- [x] T028 [P] [US3] Create `RecommendedReadings` component (`"Cuaderno de Taller — Lecturas recomendadas para continuar"`, up to 2 cards with category, date, title, clamped excerpt, read time, `"Leer ensayo →"`, and `"Explorar todos los ensayos"` link to `/`; returns `null` when empty) in `src/features/post-detail/ui/RecommendedReadings.tsx`
- [x] T029 [P] [US3] Create `ConsultancyCta` component (`"Para Fundadores y Equipos Técnicos"` with `"Hablemos de tu proyecto"` linking to `/contact`) in `src/features/post-detail/ui/ConsultancyCta.tsx`
- [x] T030 [US3] Compose `SocialShareBar`, `RecommendedReadings`, and `ConsultancyCta` into `src/features/post-detail/ui/EditorialPostDetail.tsx` and add comprehensive UI component tests (header, share, clipboard error, avatar fallback, TOC, code copy, social share targets including Telegram, recommendations exclusion/empty state, CTA `/contact`) in `__tests__/EditorialPostDetail.test.tsx`

**Checkpoint**: All UI components and interactive flows are complete and covered by automated tests.

---

## Phase 6: User Story 4 — Artículo de Muestra Completo con Datos Ficticios de Referencia (Priority: P2)

**Goal**: Upgrade `seed-pipeline-render-canvas` into a rich, realistic Spanish technical essay exercising every Atelier Digital post-detail block, seamlessly integrated with `npm run seed:posts`.

**Independent Test**: Run `npm run seed:posts -- --force` and verify `mdposts/seed-pipeline-render-canvas.mdx` renders all 5 numbered sections, 3-stage architecture diagram, 2 copyable code blocks with filenames, pull quote, `<FieldNote>`, 3-metric `<MetricsPanel>`, and repository card with zero placeholder copy.

- [x] T031 [US4] Extend seed manifest types and YAML frontmatter serialization for optional enriched fields (`titleEmphasis`, `notebookNumber`, `authorRole`, `authorAvatar`, `architectureDiagram`, `repository`) in `src/features/home/domain/seedManifest.ts` and `scripts/seed-posts.mjs`
- [x] T032 [US4] Upgrade `seed-pipeline-render-canvas` with complete realistic Spanish essay (5 sections, 3-stage architecture diagram, pull quote, 2 code blocks with filenames, `<FieldNote>`, 3-metric `<MetricsPanel>`, repository metadata) in `src/features/home/domain/seed-articles.json`
- [x] T033 [US4] Regenerate local seed articles via `npm run seed:posts -- --force` so `mdposts/seed-pipeline-render-canvas.mdx` is up to date and verify existing articles (`primer-post-test.mdx`, `segundo-post-test.mdx`) remain untouched

---

## Phase 7: Polish & Verification Gates

**Purpose**: Automated quality, architecture, test, and visual/accessibility verification.

- [ ] T034 Run full quality gate (`vp check`, `vp test --run`, Clean Architecture boundary check, typed env config guard, zero regressions on `__tests__/Article.test.tsx`) via `bash .specify/scripts/bash/check-quality-gate.sh --skip-build` [verify:quality]
- [ ] T035 Verify Atelier Digital design tokens, WCAG AA contrast, keyboard navigation, `prefers-reduced-motion`, and 0px horizontal overflow at 1280px, 768px, and 375px [verify:design]

---

## Dependencies & Execution Order

- **Phase 1 (`T001`–`T002`)** → blocks **Phase 2 (`T003`–`T011`)**
- **Phase 2 (`T003`–`T011`)** → blocks **Phases 3, 4, 5** (`T003`–`T006` run in parallel; `T007`→`T008`→`T009`→`T010`; `T011` verifies all)
- **Phase 3 (US1 — MVP)** → establishes `EditorialPostDetail.tsx` and App Router delivery (`T012`–`T014` and `T019` parallelizable)
- **Phase 4 (US2)** → `T020`–`T024` all parallelizable → `T025` → `T026`
- **Phase 5 (US3)** → `T027`–`T029` all parallelizable → `T030`
- **Phase 6 (US4)** → `T031` → `T032` → `T033` (can run in parallel with Phase 5 once Phase 1 is done)
- **Phase 7** → runs after Phases 1–6 are complete

## Implementation Strategy

1. **MVP First**: Complete Phases 1–3 to deliver a working, resilient Atelier Digital post detail view with 404/error/loading states.
2. **Enriched Reading Core**: Complete Phase 4 for the asymmetric TOC, architecture visual, and MDX evidence blocks.
3. **Distribution & Retention**: Complete Phase 5 for the monochrome Atelier Digital social share bar (X, LinkedIn, WhatsApp, Telegram, Copy Link), recommended readings, and consultancy CTA.
4. **Showcase Content & Gates**: Complete Phase 6 to populate the rich fictional essay and Phase 7 to pass all quality and visual gates.
