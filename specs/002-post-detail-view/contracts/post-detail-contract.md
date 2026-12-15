# Interface Contracts: Vista Editorial de Detalle de Artículo (`002-post-detail-view`)

## 1. Repository Port (`src/features/post-detail/application/postDetailRepository.ts`)

```ts
export interface RawPostRecord<TContent = unknown> {
  slug: string;
  rawBody: string;
  content: TContent;
  metadata: RawPostMetadata;
}

export type RepositoryReadResult<TContent = unknown> =
  | { kind: 'found'; record: RawPostRecord<TContent> }
  | { kind: 'not_found' }
  | { kind: 'error'; reason: string };

export interface PostDetailRepository<TContent = unknown> {
  findBySlug(slug: string): Promise<RepositoryReadResult<TContent>>;
  listAllSummaries(): Promise<readonly RawPostMetadata[]>;
}
```

- **Invariants**:
  - `findBySlug` MUST NOT throw for missing files (`ENOENT`); it returns `{ kind: 'not_found' }`.
  - Unexpected filesystem/parse errors return `{ kind: 'error', reason }`.
  - `listAllSummaries` returns all available published summaries (or empty list if none).

---

## 2. Application Use Case (`src/features/post-detail/application/getPostDetail.ts`)

```ts
export async function getPostDetail<TContent>(
  slug: string,
  repository: PostDetailRepository<TContent>,
): Promise<GetPostDetailResult<TContent>>;
```

- **Behavior**:
  1. Validates `slug` format via `isValidPostSlug(slug)`. Invalid/malformed slugs immediately return `{ status: 'not_found', slug }` without touching the repository.
  2. Calls `repository.findBySlug(slug)`:
     - `not_found` -> returns `{ status: 'not_found', slug }`.
     - `error` -> returns `{ status: 'storage_error', slug, message }`.
  3. Validates mandatory fields (`title`, `slug`, non-empty `rawBody`) via `buildEditorialPostDetail(...)`:
     - Missing/corrupted mandatory fields -> returns `{ status: 'storage_error', slug, message }`.
  4. Fetches `repository.listAllSummaries()` (gracefully degrading to `[]` if summary listing fails) and computes `[0..2]` recommended articles via `selectRecommendedArticles`.
  5. Returns `{ status: 'ok', detail, content }`.

---

## 3. Delivery Route Contract (`app/posts/[slug]/`)

| Route / File | Responsibility |
| :--- | :--- |
| `lib/postDetail.ts` | Composition root binding `mdxPostDetailRepository` to `getPostDetail` and exposing `loadPostDetail(slug)` & `loadPostMetadataSafe(slug)`. |
| `app/posts/[slug]/layout.tsx` | Calls `loadPostMetadataSafe(slug)`; returns valid SEO metadata + JSON-LD (`JSON.stringify`) when found, or safe fallback metadata when missing (never throws `ENOENT`). |
| `app/posts/[slug]/page.tsx` | Calls `loadPostDetail(slug)`: renders `<EditorialPostDetail />` on `ok`, calls `notFound()` on `not_found`, throws sanitized `Error` on `storage_error` for `error.tsx`. |
| `app/posts/[slug]/not-found.tsx` | Editorial 404 state in Atelier Digital style with direct link back to `/` (`"Volver a todos los artículos"`). |
| `app/posts/[slug]/error.tsx` | Client error boundary with calm editorial fallback, retry button (`reset()`), and return link to `/`, zero stack traces. |
| `app/posts/[slug]/loading.tsx` | Reserved-proportion loading skeleton preventing CLS during navigation. |

---

## 4. UI Component & MDX Custom Component Contracts (`src/features/post-detail/ui/`)

Strictly **one component per file**:

| Component | Key Props | Accessibility / Behavior Contract |
| :--- | :--- | :--- |
| `EditorialPostDetail.tsx` | `detail: EditorialPostDetail`, `content: Post['content']` | Top-level editorial composition (`<article>`), ambient glow, 2-column asymmetric layout on desktop (`lg:grid-cols-[260px_minmax(0,1fr)]` when `toc.length > 0`, centered single column when `toc.length === 0`). |
| `PostHeader.tsx` | `detail: EditorialPostDetail` | Return link `"Volver a todos los artículos"` (`href="/"`), category badge + optional `notebookNumber`, `<h1>` with optional italic `titleEmphasis`, lead excerpt, metadata bar with author avatar/initials fallback, `<time>`, read time, and `<ShareArticleButton />`. |
| `AuthorAvatar.tsx` | `author: AuthorProfile` | Renders image with `onError` fallback to typographic initials badge preserving `w-11 h-11` dimensions. |
| `ShareArticleButton.tsx` | `title: string` | Copies `window.location.href`; `aria-live="polite"` feedback: `"¡Enlace copiado!"` (2s) or `"No se pudo copiar automáticamente"` (3s). |
| `ArchitectureVisual.tsx` | `diagram?: ArchitectureDiagram`, `coverImage?: CoverImage` | Renders framed 3-stage schematic diagram with caption OR cover image; returns `null` if neither is present. |
| `PostSidebarToc.tsx` | `entries: readonly TocEntry[]`, `repository?: RepositoryReference` | Sticky desktop sidebar (`"Sumario del Ensayo"` + section count + `01..NN` links) and optional `"REPOSITORIO DEL PATRÓN"` external card (`target="_blank" rel="noopener noreferrer"`). |
| `PostMdxContent.tsx` | `content: Post['content']` | Wraps `<MDXRemote />` with editorial typography overrides + `<CodeBlock />`, `<FieldNote />`, `<MetricsPanel />`, plus legacy `CodeFrame` and `PostImage`. |
| `CodeBlock.tsx` | `filename?: string`, `language?: string`, `children: ReactNode` | Header bar with filename/language + `"Copiar código"` button -> `"Copiado"` (2s) or error notice (3s) via `aria-live="polite"`; internal `overflow-x-auto` preventing page-level horizontal scroll. |
| `FieldNote.tsx` | `title?: string`, `children: ReactNode` | Editorial callout with Lucide icon (`Compass` / `Sparkles`) and warm Atelier Digital border/surface tokens. |
| `MetricsPanel.tsx` | `title?: string`, `metrics: readonly MetricItem[]` | Responsive grid displaying label, optimized value, struck-through baseline (`line-through`), and improvement badge. |
| `SocialShareBar.tsx` | `targets: readonly SocialShareTarget[]`, `canonicalUrl: string` | Post-prose social share bar (`"¿Te resultó útil este ensayo? Compártelo"`) with X, LinkedIn, WhatsApp, and Telegram share links (`target="_blank" rel="noopener noreferrer"`) styled with cohesive monochrome Atelier Digital icons (`text-on-surface-variant` -> `hover:text-primary`, `bg-surface-container-high` + subtle `outline-variant/50` border) plus `"Copiar enlace"` button reusing `useCopyFeedback` (`aria-live="polite"`, 2s confirmation). |
| `RecommendedReadings.tsx` | `articles: readonly RecommendedArticle[]` | `"Cuaderno de Taller — Lecturas recomendadas para continuar"`, up to 2 cards with `"Leer ensayo →"` and catalog link `"Explorar todos los ensayos"` (`href="/"`). Returns `null` when `articles.length === 0`. |
| `ConsultancyCta.tsx` | — | `"Para Fundadores y Equipos Técnicos"` editorial CTA card with `"Hablemos de tu proyecto"` linking to `/contact`. |
