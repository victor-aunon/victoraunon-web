# Phase 1 Data Model: Vista Editorial de Proyectos & Artefactos de Taller

**Feature**: `004-projects-view` | **Date**: 2026-12-15

## Domain Entities & Value Objects

All types live in `src/features/projects/domain/projectsTypes.ts` with `readonly` properties and zero external dependencies.

### 1. `ProjectCategory` & `ProjectFilterId`
- `ProjectCategory`: `'graphics' | 'local-first' | 'open-source' | 'consulting'`
- `ProjectFilterId`: `'all' | ProjectCategory`

### 2. `ProjectFilterTab`
| Field | Type | Constraints |
|---|---|---|
| `id` | `ProjectFilterId` | Must belong to the 5 allowed filter IDs |
| `label` | `string` | Non-empty trimmed string |
| `showTotalCount` | `boolean` | `true` only for `'all'` |

### 3. `ProjectStatusTone` & `ProjectStatus`
- `ProjectStatusTone`: `'secondary' | 'primary'`
- `ProjectStatus`:
  - `label`: non-empty string (e.g., `"En producción"`, `"Activo y Open Source"`, `"Adoptado por Startups"`)
  - `tone`: `ProjectStatusTone`

### 4. `ProjectActionLink`
| Field | Type | Constraints |
|---|---|---|
| `label` | `string` | Non-empty trimmed string |
| `href` | `string` | Safe internal path (`/^\/(?!\/)/`) or `https://` URL; never `#`, `javascript:`, `data:` |
| `variant` | `'primary' | 'secondary' | 'muted'` | Visual hierarchy of the link |
| `external` | `boolean` | `true` for external `https://` URLs (`target="_blank" rel="noopener noreferrer"`) |

### 5. `ProjectMetric`
| Field | Type | Constraints |
|---|---|---|
| `value` | `string` | Non-empty string (e.g., `"< 4.2ms"`, `"3.8 KB"`) |
| `previousValue` | `string \| undefined` | Optional crossed-out baseline (e.g., `"45 KB"`) |
| `label` | `string` | Non-empty description |
| `tone` | `'primary' | 'secondary' | 'neutral'` | Semantic color token |

### 6. `ProjectVisualSpec` (Discriminated Union)
- **Variant A (`kind: 'telemetry'`)**:
  - `title`: string (`"Telemetría de Frames (60s Sostenidos)"`)
  - `highlightValue`: string (`"120.0 FPS"`)
  - `targetLabel`: string (`"Meta 8.3ms"`)
  - `footerLeft`: string (`"Hilo Secundario (Worker)"`)
  - `footerRight`: string (`"Garbage Collection: 0ms"`)
- **Variant B (`kind: 'editorial-image'`)**:
  - `imageSrc`: string (optional safe URL or local `/images/...` path; empty triggers fallback)
  - `imageAlt`: string (non-empty accessible alt text)
  - `fallbackTitle`: string (e.g., `"Atelier Notes · OPFS"`)
  - `badgeLeft`: string (`"Local OPFS Persistence"`)
  - `badgeRight`: string (`"E2EE Peer-to-Peer"`)
- **Variant C (`kind: 'micro-interaction-sandbox'`)**:
  - `title`: string (`"Demostración de Micro-Interacción"`)
  - `badge`: string (`"Zero-Dep"`)
  - `caption`: string (`"Haz clic en los nodos para experimentar la respuesta de oscilación física sin JS adicional."`)
  - `nodes`: `readonly SandboxNode[]` (exactly 3 items: `elastic-spring`, `damped-motion`, `inertial-snap`)

### 7. `FeaturedProject`
| Field | Type | Constraints |
|---|---|---|
| `id` | `string` | Unique non-empty slug (`kroma-engine`, `atelier-notes`, `vectra-ui`) |
| `category` | `ProjectCategory` | Valid category |
| `disciplineLabel` | `string` | Non-empty badge label |
| `disciplineTone` | `'secondary' | 'primary'` | Badge surface/text tone |
| `stackLabel` | `string` | Non-empty stack summary |
| `period` | `string` | Non-empty year/range |
| `status` | `ProjectStatus` | Operational status |
| `title` | `string` | Non-empty project headline |
| `engineeringChallenge` | `string` | Non-empty challenge narrative |
| `architecturalSolution` | `string` | Non-empty solution narrative |
| `actions` | `readonly ProjectActionLink[]` | At least 1 valid link |
| `visual` | `ProjectVisualSpec` | Discriminated visual spec |
| `metrics` | `readonly ProjectMetric[]` | 2 or 3 quantified metrics |

### 8. `WorkshopTool`
| Field | Type | Constraints |
|---|---|---|
| `id` | `string` | Unique non-empty slug |
| `category` | `ProjectCategory` | Valid category (`'open-source'` by default) |
| `stackBadge` | `string` | Non-empty stack label |
| `stars` | `number` | Finite integer `>= 0` |
| `name` | `string` | Non-empty monospace repository/tool name |
| `description` | `string` | Non-empty summary |
| `actionLabel` | `string` | Non-empty link label |
| `href` | `string` | Safe `https://` or internal `/` URL |

### 9. `CollaborationBridge`
| Field | Type | Constraints |
|---|---|---|
| `contextLabel` | `string` | `"Colaboración de Alto Impacto"` |
| `availabilityLabel` | `string` | Non-empty current availability window |
| `headline` | `string` | Non-empty CTA headline |
| `description` | `string` | Non-empty value proposition |
| `primaryCta` | `ProjectActionLink` | Points to `/services` |
| `secondaryCta` | `ProjectActionLink` | Points to `/contact` or validated `https://` booking URL |
| `trustFootnote` | `string` | `"Trato directo de ingeniero a fundador · Acuerdo NDA previo"` |

### 10. `ProjectsViewModel`
Aggregate root returned to UI:
- `contextLabel`, `atelierLabel`, `headlinePrefix`, `headlineEmphasis`, `headlineSuffix`, `leadCopy`
- `filterTabs`: exactly 5 tabs (`all`, `graphics`, `local-first`, `open-source`, `consulting`)
- `totalArtifactsCount`: computed (`featuredProjects.length + workshopTools.length`)
- `featuredProjects`: exactly 3 featured case studies
- `workshopHeader`: `{ eyebrow, subtitle, headline, description }`
- `workshopTools`: exactly 4 open-source micro-tools
- `collaborationBridge`: `CollaborationBridge`

## Domain Invariants & Pure Functions

- `isSafeProjectHref(href: string): boolean`: accepts `/...` (not `//`) or `https://...` parsed via `new URL()`; rejects `#`, `javascript:`, `data:`, `http://`, blank strings.
- `resolveBookingHref(rawUrl: string): string`: returns trimmed `rawUrl` if valid `https://` or safe internal path, else `'/contact'`.
- `validateProjectsCatalog(input: ProjectsCatalogInput): ProjectsViewModel`: enforces all cardinality, non-empty text, non-negative star count, and URL invariants; throws typed `ProjectsValidationError` on violation.
- `filterFeaturedProjects(projects: readonly FeaturedProject[], filter: ProjectFilterId): readonly FeaturedProject[]`: pure filter returning all projects when `filter === 'all'`, else matching `project.category === filter`.
