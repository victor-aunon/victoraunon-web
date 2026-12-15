# Research & Technical Decisions: Vista Editorial de Detalle de Artículo (`002-post-detail-view`)

**Date**: 2026-12-14  
**Feature**: [spec.md](./spec.md)  
**Stitch Reference**: Project `12272469667348468104`, Screen `bdf94554eb884602a2efc84ed4210c22` (*"Artículo: Pipeline de Render sin Frameworks"*)

---

## 1. Clean Architecture Wiring with Oxlint Boundary Rules

- **Decision**: Organize the feature as a vertical slice in `src/features/post-detail/` (`domain/`, `application/`, `infrastructure/`, `ui/`) and introduce a thin server composition root at `lib/postDetail.ts` that wires `mdxPostDetailRepository` (from `src/features/post-detail/infrastructure/`) into `getPostDetail` (from `src/features/post-detail/application/`). `app/posts/[slug]/page.tsx` and `app/posts/[slug]/layout.tsx` import exclusively from `lib/postDetail.ts` and `src/features/post-detail/ui/`.
- **Rationale**: `vite.config.ts` enforces `no-restricted-imports` forbidding `app/**/*.tsx`, `components/**/*.{tsx,jsx}`, and `src/**/ui/**` from importing `**/infrastructure/**`. A dedicated `.ts` composition root in `lib/postDetail.ts` respects the exact Oxlint boundary while keeping `app/posts/[slug]/page.tsx` a pure delivery layer and preserving strict testability of `domain/`, `application/`, and `infrastructure/`.
- **Alternatives Considered**:
  - Importing `infrastructure/` directly in `app/posts/[slug]/page.tsx`: Rejected — triggers fatal Oxlint Clean Architecture violation (`vite.config.ts` lines 120–136).
  - Putting filesystem I/O inside `application/`: Rejected — breaks hexagonal dependency inversion and makes use case unit tests depend on disk I/O.

---

## 2. Preserving Legacy `components/Posts/Article` Compatibility

- **Decision**: Keep `components/Posts/Article/*` intact and build the new Atelier Digital post detail components under `src/features/post-detail/ui/`. Update `app/posts/[slug]/page.tsx` to render `EditorialPostDetail` instead of legacy `ClientArticle`.
- **Rationale**: Existing unit test `__tests__/Article.test.tsx` explicitly asserts legacy `Article` structure (`PostHero`, `PostInfo`, `PostTags`, `MDContent`). Quality Gate Integrity forbids modifying existing test files to pass. Building the new UI inside `src/features/post-detail/ui/` ensures 100% backwards compatibility with existing tests (`SC-005`) while delivering a clean, atomic, one-component-per-file vertical slice.
- **Alternatives Considered**:
  - Refactoring `components/Posts/Article/Article.tsx` in place: Rejected — would break `__tests__/Article.test.tsx` and mix legacy styling with the new vertical slice.

---

## 3. Enriched MDX Prose & Editorial Evidence Blocks

- **Decision**: Render serialized MDX via `next-mdx-remote` inside `src/features/post-detail/ui/PostMdxContent.tsx` with a custom `components` map providing:
  - Styled editorial overrides for `h2`, `h3`, `blockquote`, `pre`, `code`, `a`, `ul`, `ol`, `table` (contained horizontal scroll wrapper for mobile `0px` page overflow).
  - Custom MDX components: `<FieldNote title="...">...</FieldNote>` and `<MetricsPanel title="..." metrics={[...]} />`.
  - Preserved legacy MDX components (`CodeFrame`, `PostImage`) so pre-existing articles (`primer-post-test.mdx`, `segundo-post-test.mdx`) render without breakage (`FR-012`).
- **Rationale**: The repository already uses `next-mdx-remote` v6 + `rehype-slug` + `rehype-highlight` in `lib/mdx.ts`. Extending the MDX `components` map requires zero new runtime dependencies, works identically for both enriched articles and legacy MDX posts, and supports code block filenames via custom `<CodeSnippet filename="...">` or `pre` wrapper with copy-to-clipboard button.
- **Alternatives Considered**:
  - Replacing `next-mdx-remote` with a custom AST renderer: Rejected — unnecessary dependency churn and risks breaking existing MDX posts.
  - Hardcoding the showcase article as static JSX: Rejected — violates content-driven architecture and `FR-012`.

---

## 4. Deterministic Table of Contents (TOC) Extraction

- **Decision**: Extract level-2 (`## `) Markdown headings from raw MDX body (ignoring fenced code blocks) in a pure domain function `extractTableOfContents(rawMarkdown)` inside `src/features/post-detail/domain/tableOfContents.ts`, generating deterministic slugs matching `rehype-slug` (`github-slugger` rules) and ordinal indices (`01`, `02`, ...).
- **Rationale**: Extracting TOC in `domain/` rather than scanning the DOM in `useEffect` guarantees zero Cumulative Layout Shift (`EC-11`), works during SSR, is 100% unit-testable without JSDOM, and allows cleanly hiding the sidebar when `toc.length === 0` (`EC-04`).
- **Alternatives Considered**:
  - Client-side DOM query (`document.querySelectorAll('h2')`): Rejected — causes layout shift on hydration and couples TOC structure to client runtime.

---

## 5. Safe 404, Error Boundary, and Loading States in Next.js App Router

- **Decision**:
  - Guard `app/posts/[slug]/layout.tsx` (`generateMetadata` and `Layout`) using `loadPostMetadataSafe(slug)` so unknown or malformed slugs never throw `ENOENT` in the layout before `page.tsx` runs.
  - Validate slug format in `domain/` (`^[a-z0-9]+(?:-[a-z0-9]+)*$`, rejecting path traversal `..` or `/` characters).
  - In `app/posts/[slug]/page.tsx`, translate `GetPostDetailResult`:
    - `ok` -> render `<EditorialPostDetail ... />`
    - `not_found` -> call Next.js `notFound()` -> renders `app/posts/[slug]/not-found.tsx` (Atelier Digital editorial 404 with return link to `/`)
    - `storage_error` -> throw a sanitized `PostDetailLoadError` caught by `app/posts/[slug]/error.tsx` (recoverable editorial error boundary with retry + return to `/`, zero stack traces exposed)
  - Add `app/posts/[slug]/loading.tsx` with reserved Atelier Digital skeleton dimensions to prevent CLS.
- **Rationale**: Currently `app/posts/[slug]/layout.tsx` calls `getPostMetadataBySlug(slug)` unguarded, which crashes with an unhandled `ENOENT` on missing slugs. Using Next.js App Router's native `not-found.tsx`, `error.tsx`, and `loading.tsx` fulfills `FR-013`, `EC-01`, `EC-02`, `EC-11`, and the Impeccable UI Craft Lifecycle.
- **Alternatives Considered**:
  - Catching errors only inside `page.tsx`: Rejected — `layout.tsx` executes alongside/before `page.tsx` and would still crash on 404 slugs.

---

## 6. Clipboard Copy Resilience & Accessibility

- **Decision**: Create a small client helper hook/utility in `src/features/post-detail/ui/useCopyFeedback.ts` (shared by Share button and Code Block copy button) that:
  - Uses `navigator.clipboard.writeText(value)` when available.
  - Catches permission/API rejections cleanly without uncaught exceptions.
  - Transitions state between `'idle' | 'copied' | 'error'`:
    - `'copied'` shows `"¡Enlace copiado!"` (Share) or `"Copiado"` (Code) and resets to `'idle'` after `2000ms` (`US1-S3`, `US2-S3`).
    - `'error'` shows `"No se pudo copiar automáticamente"` and resets to `'idle'` after `3000ms` (`EC-10`).
  - Announces state changes via `aria-live="polite"`.
- **Rationale**: Centralizes timer cleanup (preventing memory leaks on unmount), guarantees deterministic 2s/3s reset timings, and makes clipboard failure handling trivially unit-testable.
- **Alternatives Considered**:
  - Duplicating clipboard `try/catch` and `setTimeout` logic in multiple components: Rejected — error-prone and violates DRY.

---

## 7. Fictional Showcase Article Integration

- **Decision**: Upgrade the existing `seed-pipeline-render-canvas` entry in `src/features/home/domain/seed-articles.json` (and extend `scripts/seed-posts.mjs` + `src/features/home/domain/seedManifest.ts` to serialize optional enriched frontmatter fields: `notebookNumber`, `titleEmphasis`, `authorRole`, `authorAvatar`, `architectureDiagram`, `repository`), then regenerate `mdposts/seed-pipeline-render-canvas.mdx` via `npm run seed:posts -- --force`.
- **Rationale**: `seed-pipeline-render-canvas` already exists in the home seed catalog (`001-atelier-digital-home`), so upgrading it immediately makes the home page card link straight to the full Atelier Digital showcase article without creating duplicate entries or polluting production posts.
- **Alternatives Considered**:
  - Creating a separate non-seeded `.mdx` file: Rejected — duplicates the existing `seed-pipeline-render-canvas` article and bypasses `npm run seed:posts` / `seed:posts:clean`.
