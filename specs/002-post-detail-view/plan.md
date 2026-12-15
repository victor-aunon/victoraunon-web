# Implementation Plan: Vista Editorial de Detalle de Artículo (Atelier Digital)

**Branch**: `002-post-detail-view` | **Date**: 2026-12-14 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/002-post-detail-view/spec.md`

## Summary

Redesign the blog post detail view (`/posts/[slug]`) to match the **Atelier Digital** Stitch reference screen *"Artículo: Pipeline de Render sin Frameworks"* (`projects/12272469667348468104/screens/bdf94554eb884602a2efc84ed4210c22`). Implement the entire feature as a Clean Architecture vertical slice under `src/features/post-detail/` (`domain/`, `application/`, `infrastructure/`, `ui/`) wired through a thin server composition root (`lib/postDetail.ts`) and Next.js App Router delivery layer (`app/posts/[slug]/page.tsx`, `layout.tsx`, `not-found.tsx`, `error.tsx`, `loading.tsx`). Upgrade the `seed-pipeline-render-canvas` showcase article with rich realistic Spanish content exercising all editorial blocks while preserving 100% compatibility with existing articles and legacy tests.

## Technical Context

**Language/Version**: TypeScript 5.7.3 (strict mode) on Node.js 22+  
**Primary Dependencies**: Next.js 16.1.1 (App Router), React 19.2.3, Tailwind CSS 4 (`@theme` Atelier Digital tokens in `app/globals.css`), `@tailwindcss/typography`, `next-mdx-remote` v6, `gray-matter`, `reading-time`, `rehype-slug`, `rehype-autolink-headings`, `rehype-highlight`, `lucide-react`  
**Storage**: Local filesystem MDX files in `mdposts/` + seed manifest in `src/features/home/domain/seed-articles.json`  
**Testing**: Vite+ (`vp check`, `vp test --run` with `vite-plus/test`), React Testing Library, JSDOM, Playwright + `@axe-core/playwright` for visual/a11y verification  
**Target Platform**: Modern web browsers (Desktop 1280px+, Tablet 768px, Mobile 375px), SSR/SSG via Next.js App Router  
**Project Type**: Full-stack web application (Next.js App Router)  
**Performance Goals**: Zero Cumulative Layout Shift (SSR-extracted TOC + reserved loading skeleton), 0px horizontal overflow across 375px–1440px, instant reduced-motion fallback  
**Constraints**:
- Zero new npm dependencies required
- Strictly one component per file in `ui/`
- Domain/Application/Infrastructure functions <= 50 lines, cyclomatic complexity <= 10, max depth <= 3, max params <= 4
- Zero `infrastructure/` imports in `app/**/*.tsx` or `ui/` (enforced by Oxlint in `vite.config.ts`)
- Never build after changes (`vp check` + `vp test --run` only)
- Preserve legacy `components/Posts/Article/*` and all existing tests untouched

**Scale/Scope**: 1 vertical feature slice (`src/features/post-detail/`), 1 composition root (`lib/postDetail.ts`), 5 route files in `app/posts/[slug]/`, 1 upgraded showcase seed article, and comprehensive unit/component tests.

## Constitution Check

*Pre-Design & Post-Design Gate Evaluation:*

- **Clean Architecture Boundaries**: PASS — Strict unidirectional dependency flow (`domain/` -> zero external deps; `application/` -> `domain/` only; `infrastructure/` -> `application/` + `domain/` + `lib/mdx`; `ui/` -> `domain/` + React; `lib/postDetail.ts` composition root bridges `app/posts/[slug]/*.tsx` to `application/` + `infrastructure/` without violating `vite.config.ts` Oxlint rules).
- **Function Complexity Limits**: PASS — All domain validators, TOC extractor, recommendation selector, use case, and repository adapter helpers are small single-responsibility functions (< 50 lines, complexity <= 10, depth <= 3, params <= 4).
- **Styling & Token Integrity**: PASS — Uses existing Atelier Digital `@theme` semantic tokens in `app/globals.css` (`surface`, `surface-container-*`, `on-surface`, `on-surface-variant`, `primary`, `secondary`, `outline-variant`, `font-serif`, `font-sans`, `font-mono`). Zero raw hex colors or arbitrary brackets in Tailwind utilities; zero ghost CSS classes.
- **Atomic Design**: PASS — Strictly one React component per file under `src/features/post-detail/ui/`.
- **Impeccable UI Craft Lifecycle**: PASS — Includes loading skeleton (`loading.tsx`), empty states (0-heading TOC omission, 0-recommendation omission, missing avatar initials fallback), editorial 404 (`not-found.tsx`), recoverable error boundary (`error.tsx`), `prefers-reduced-motion` support, and WCAG AA contrast + `aria-live` announcements.
- **Quality Gate & Evidence Integrity**: PASS — Zero modifications to `vite.config.ts`, `package.json` scripts, `.specify/scripts/`, `.specify/extensions.yml`, or existing test files.

## Project Structure

### Documentation (this feature)

```text
specs/002-post-detail-view/
├── spec.md                              # Audited feature specification (98/100)
├── SPEC_AUDIT.md                        # Specification completeness audit
├── plan.md                              # This file (/speckit-plan output)
├── research.md                          # Phase 0 technical decisions & rationale
├── data-model.md                        # Phase 1 domain entities, invariants & frontmatter
├── quickstart.md                        # Phase 1 runnable validation scenarios
├── contracts/
│   └── post-detail-contract.md          # Phase 1 ports, use case, route & UI contracts
└── tasks.md                             # Phase 2 output (/speckit-tasks — next step)
```

### Source Code (repository root)

```text
types/
└── Post.ts                              # Extend PostMetadata with optional enriched editorial fields

lib/
├── mdx.ts                               # Parse optional enriched frontmatter + expose raw MDX helper
└── postDetail.ts                        # Server composition root wiring repository -> use case

app/posts/[slug]/
├── layout.tsx                           # Safe metadata + JSON-LD (no crash on 404 slugs)
├── page.tsx                             # Thin delivery layer invoking loadPostDetail
├── not-found.tsx                        # Editorial Atelier Digital 404 state
├── error.tsx                            # Recoverable editorial error boundary (no stack traces)
└── loading.tsx                          # CLS-safe Atelier Digital article skeleton

src/features/post-detail/
├── domain/
│   ├── postDetailTypes.ts               # Pure entities & value objects
│   ├── postDetailValidation.ts          # Slug validation, safe URL check, author initials, entity builder
│   ├── tableOfContents.ts               # Deterministic H2 extraction (ignoring code fences)
│   └── recommendedArticles.ts           # Category/date-prioritized [0..2] selector excluding current slug
├── application/
│   ├── postDetailRepository.ts          # Repository port interface + typed read results
│   └── getPostDetail.ts                 # Use case returning ok | not_found | storage_error
├── infrastructure/
│   └── mdxPostDetailRepository.ts       # Filesystem/MDX adapter mapping ENOENT & I/O errors
└── ui/
    ├── useCopyFeedback.ts               # Shared clipboard copy hook with 2s/3s reset & aria-live state
    ├── AuthorAvatar.tsx                 # Avatar image with graceful initials fallback
    ├── ShareArticleButton.tsx           # Share URL button with accessible feedback
    ├── PostHeader.tsx                   # Return link, category/notebook badge, H1, excerpt, metadata bar
    ├── ArchitectureVisual.tsx           # Framed 3-stage schematic diagram or cover image fallback
    ├── PostSidebarToc.tsx               # Sticky "Sumario del Ensayo" + optional repository card
    ├── CodeBlock.tsx                    # Editorial code frame with filename + copy button
    ├── FieldNote.tsx                    # "Nota de campo" MDX callout component
    ├── MetricsPanel.tsx                 # Comparative metrics MDX panel (new vs struck-through baseline)
    ├── PostMdxContent.tsx               # MDXRemote wrapper with editorial & legacy components
    ├── SocialShareBar.tsx               # Post-prose social share bar (X, LinkedIn, WhatsApp, Telegram, Copy link + monochrome Atelier icons)
    ├── RecommendedReadings.tsx          # "Cuaderno de Taller" up to 2 recommended essay cards
    ├── ConsultancyCta.tsx               # "Para Fundadores y Equipos Técnicos" CTA -> /contact
    └── EditorialPostDetail.tsx          # Top-level asymmetric layout composition

src/features/home/domain/
├── seed-articles.json                   # Upgraded full showcase essay for seed-pipeline-render-canvas
└── seedManifest.ts                      # Support optional enriched frontmatter fields in seed renderer

scripts/
└── seed-posts.mjs                       # Serialize optional enriched frontmatter into generated MDX

__tests__/
├── postDetailDomain.test.ts             # Unit tests: slug, URLs, TOC, recommendations, initials, invariants
├── getPostDetail.test.ts                # Unit tests: use case ok / not_found / storage_error / corrupt data
├── mdxPostDetailRepository.test.ts      # Unit tests: infrastructure adapter ENOENT & read failure mapping
└── EditorialPostDetail.test.tsx         # Component tests: header, share, TOC, copy code, metrics, 404/fallbacks
```

**Structure Decision**: Clean Architecture vertical slice under `src/features/post-detail/` following the exact pattern established by `src/features/home/` in `001-atelier-digital-home`, paired with a thin server composition root (`lib/postDetail.ts`) to satisfy Oxlint's strict UI-to-Infrastructure boundary rule.

## Complexity Tracking

No Constitution or Clean Architecture violations. All gates pass without exceptions.
