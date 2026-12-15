# Data Model: Vista Editorial de Detalle de Artículo (`002-post-detail-view`)

## 1. Domain Entities & Value Objects (`src/features/post-detail/domain/`)

### 1.1 `AuthorProfile`
| Field | Type | Constraints / Default |
| :--- | :--- | :--- |
| `name` | `string` | Non-empty trimmed string (default `"Víctor Auñón"` if omitted in raw metadata) |
| `role` | `string` | Non-empty string (default `"Ingeniero de Software & Arquitecto Web"`) |
| `avatarUrl` | `string \| undefined` | Optional; must be a safe `http://`, `https://`, or root-relative `/...` path; invalid values discarded |
| `initials` | `string` | Derived deterministically from `name` (1–2 uppercase letters, e.g. `"VA"`) used as typographic fallback (`FR-014`) |

### 1.2 `ArchitectureStage` & `ArchitectureDiagram`
Optional featured schematic visual displayed between the editorial header and the reading body (`FR-004`).

| Entity | Field | Type | Constraints |
| :--- | :--- | :--- | :--- |
| `ArchitectureStage` | `step` | `string` | Ordinal label, e.g. `"01"`, `"02"`, `"03"` |
| `ArchitectureStage` | `label` | `string` | Stage title (e.g. `"Entrada & Escena"`) |
| `ArchitectureStage` | `detail` | `string` | Short technical description |
| `ArchitectureStage` | `metric` | `string` | Quantitative indicator (e.g. `"< 2.1 ms"`) |
| `ArchitectureDiagram` | `title` | `string` | Non-empty schematic title |
| `ArchitectureDiagram` | `version` | `string` | Optional version badge (e.g. `"v2.4 · 60 FPS"`) |
| `ArchitectureDiagram` | `stages` | `readonly ArchitectureStage[]` | MUST contain `>= 1` stage; if `0` stages, the entire `architectureDiagram` is normalized to `undefined` (`EC-08`) |
| `ArchitectureDiagram` | `caption` | `string` | Descriptive caption below the frame |

### 1.3 `RepositoryReference`
Optional companion repository card in the sticky sidebar (`FR-006`).

| Field | Type | Constraints |
| :--- | :--- | :--- |
| `name` | `string` | Non-empty repository display name (e.g. `"victor-aunon/canvas-render-pipeline"`) |
| `url` | `string` | Validated strictly as `http://` or `https://`; invalid or unsafe URLs (`javascript:`, malformed) cause the entire `RepositoryReference` to be discarded (`undefined`) (`FR-014`, `EC-07`) |
| `branch` | `string \| undefined` | Optional branch/tag label (e.g. `"main"`) |

### 1.4 `SocialShareTarget`
External social share intent targets generated deterministically from the article's canonical URL and title (`FR-008`).

| Field | Type | Constraints |
| :--- | :--- | :--- |
| `platform` | `'x' \| 'linkedin' \| 'whatsapp' \| 'telegram'` | Target social network identifier for cohesive monochrome Atelier Digital icon & styling |
| `label` | `string` | Accessible button label (e.g. `"Compartir en X"`, `"Compartir en LinkedIn"`, `"Compartir en WhatsApp"`, `"Compartir en Telegram"`) |
| `url` | `string` | Deterministically encoded `https://` share intent URL (`encodeURIComponent` for title & canonical URL) |

### 1.5 `TocEntry` (Entrada de Sumario)
Derived deterministically from raw MDX level-2 (`## `) headings (`FR-006`).

| Field | Type | Constraints |
| :--- | :--- | :--- |
| `index` | `string` | Zero-padded 2-digit ordinal (`"01"`, `"02"`, ...) |
| `title` | `string` | Clean heading text (stripping leading `"1. "` or markdown inline formatting if present) |
| `anchorId` | `string` | URL-safe slug matching `rehype-slug` output |

### 1.6 `RecommendedArticle` (Lectura Recomendada)
Linkable summary of another published article for "Cuaderno de Taller" (`FR-009`).

| Field | Type | Constraints |
| :--- | :--- | :--- |
| `slug` | `string` | MUST NOT equal the current article's `slug` |
| `title` | `string` | Non-empty article title |
| `excerpt` | `string` | Clamped/concise summary |
| `category` | `EditorialCategory` | `'tutoriales' \| 'proyectos' \| 'opinion'` |
| `categoryLabel` | `string` | Display badge (`"Tutorial"`, `"Proyecto"`, `"Opinión"`) |
| `formattedDate` | `string` | Spanish formatted date (`"Octubre 2024"`) |
| `readTime` | `number` | Positive integer minutes |

**Selection Invariant (`selectRecommendedArticles`)**:
- Excludes current `slug`.
- Prioritizes same `category`, then newest `date` descending.
- Strictly bounded to length `[0..2]` (`FR-014`, `EC-05`, `EC-08`).

### 1.7 `EditorialPostDetail` (Aggregate Root)
Validated domain entity returned by the `getPostDetail` use case.

| Field | Type | Constraints |
| :--- | :--- | :--- |
| `slug` | `string` | Validated slug (`^[a-z0-9]+(?:-[a-z0-9]+)*$`) |
| `title` | `string` | Non-empty trimmed string (mandatory; missing -> `storage_error`) |
| `titleEmphasis` | `string \| undefined` | Optional substring of `title` rendered in italic serif emphasis (`FR-002`) |
| `excerpt` | `string` | Lead paragraph (falls back to `description` if empty) |
| `category` | `EditorialCategory` | Resolved via deterministic category rules |
| `categoryLabel` | `string` | Human-readable category badge |
| `notebookNumber` | `string \| undefined` | Optional notebook identifier (e.g. `"Cuaderno #04"`) |
| `formattedDate` | `string` | Spanish formatted publication date |
| `isoDate` | `string` | Original ISO date string for `<time dateTime>` |
| `readTime` | `number` | Positive integer (`>= 1`) |
| `author` | `AuthorProfile` | Validated author profile with initials fallback |
| `coverImage` | `{ url: string; blurUrl?: string; caption?: string } \| undefined` | Optional fallback hero visual when no `architectureDiagram` is defined |
| `architectureDiagram` | `ArchitectureDiagram \| undefined` | Optional schematic diagram (`stages.length >= 1`) |
| `toc` | `readonly TocEntry[]` | Extracted level-2 section entries (`0..N`) |
| `repository` | `RepositoryReference \| undefined` | Validated companion repository |
| `canonicalUrl` | `string` | Canonical `https://` article URL used for deterministic social sharing |
| `socialShareTargets` | `readonly SocialShareTarget[]` | Deterministically built X, LinkedIn, WhatsApp, and Telegram share targets |
| `recommendedArticles` | `readonly RecommendedArticle[]` | Strictly `[0..2]` other articles |

---

## 2. Extended MDX Frontmatter Schema (`types/Post.ts` & `lib/mdx.ts`)

All new frontmatter fields are **strictly optional** so 100% of existing MDX posts remain valid without migration (`FR-012`):

```yaml
---
title: 'Construyendo un pipeline de render sin frameworks: del canvas al buffer'
titleEmphasis: 'del canvas al buffer'
notebookNumber: 'Cuaderno #04'
date: '2024-10-15'
excerpt: '...'
slug: 'seed-pipeline-render-canvas'
category: 'tutoriales'
tags: ['JavaScript', 'Canvas', 'Arquitectura']
author: 'Víctor Auñón'
authorRole: 'Ingeniero de Software & Arquitecto Web'
authorAvatar: 'https://github.com/victor-aunon.png?size=160'
repository:
  name: 'victor-aunon/canvas-render-pipeline'
  url: 'https://github.com/victor-aunon/canvas-render-pipeline'
  branch: 'main'
architectureDiagram:
  title: 'Pipeline de Renderizado Predictivo — Canvas 2D + Offscreen Buffer'
  version: 'v2.4 · 60 FPS'
  caption: 'Flujo determinista por frame (16.6 ms): separación estricta entre estado, simulación en Worker y volcado único al lienzo.'
  stages:
    - step: '01'
      label: 'Entrada & Escena'
      detail: 'Captura de eventos y snapshot inmutable en buffer tipado.'
      metric: '< 1.8 ms'
    - step: '02'
      label: 'Simulación Worker'
      detail: 'Cálculo de física y culling fuera del hilo principal.'
      metric: '< 4.2 ms'
    - step: '03'
      label: 'Volcado Canvas 2D'
      detail: 'Transferencia zero-copy y pintado por lotes en un pase.'
      metric: '< 3.5 ms'
---
```

---

## 3. Application Result Type (`src/features/post-detail/application/`)

```ts
export type GetPostDetailResult<TContent = unknown> =
  | { status: 'ok'; detail: EditorialPostDetail; content: TContent }
  | { status: 'not_found'; slug: string }
  | { status: 'storage_error'; slug: string; message: string };
```

State transitions for clipboard interactions (`useCopyFeedback`):
- `idle` --(click)--> `copied` --(2000ms)--> `idle`
- `idle` --(click + clipboard error)--> `error` --(3000ms)--> `idle`
