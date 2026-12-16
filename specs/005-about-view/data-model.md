# Data Model: Vista Editorial Sobre Mí & Trayectoria (`005-about-view`)

**Feature**: `specs/005-about-view`  
**Date**: 2026-12-16

## Domain Entities & Value Objects

All types live in `src/features/about/domain/aboutTypes.ts` with zero external dependencies.

### `AboutAccentTone`
- Values: `'primary' | 'secondary' | 'tertiary'`
- Used to map semantic Atelier Digital tokens across shelves, timeline markers, and bridge cards.

### `MilestoneMarkerTone`
- Values: `'current' | 'recent' | 'past' | 'origin'`
- Maps visual hierarchy of the vertical timeline nodes (ochre primary for current role, sage secondary for recent role, outline for prior independent work, surface-bright for academic origins).

### `AboutActionLink`
| Field | Type | Constraints |
| --- | --- | --- |
| `label` | `string` | Non-empty trimmed string |
| `href` | `string` | Safe internal relative path starting with `/` (not `//`) OR `https://` URL |
| `external` | `boolean` | Must be `true` for `https://`, `false` for internal `/` routes |

### `AboutPortrait`
| Field | Type | Constraints |
| --- | --- | --- |
| `src` | `string` | Must start with `/images/` (local repository asset: `/images/aboutme/recorte_cuadrado_lavanda.jpg`) |
| `alt` | `string` | Non-empty descriptive alt text |
| `monogram` | `string` | Non-empty short seal (e.g., `VA / 2026`) |
| `caption` | `string` | Non-empty editorial caption |
| `coordinates` | `string` | Non-empty geographic coordinates (`39°28'N 0°22'W`) |

### `AboutHeroProfile`
| Field | Type | Constraints |
| --- | --- | --- |
| `sectionTracker` | `string` | Non-empty (`Sobre Mí · Filosofía & Oficio`) |
| `atelierCode` | `string` | Non-empty (`ATELIER N° 01`) |
| `headlinePrefix` | `string` | Non-empty |
| `headlineEmphasis` | `string` | Non-empty italic accent phrase |
| `headlineSuffix` | `string` | Non-empty |
| `bioParagraphs` | `readonly string[]` | Exactly 3 non-empty paragraphs drafted in `my-voice` |
| `availabilityLabel` | `string` | Non-empty status pill copy |
| `locationLabel` | `string` | Non-empty location & timezone (`Valencia, España · UTC+1`) |
| `portrait` | `AboutPortrait` | Validated `AboutPortrait` |

### `ManifestoPrinciple`
| Field | Type | Constraints |
| --- | --- | --- |
| `id` | `string` | Unique non-empty slug |
| `numeral` | `'I' \| 'II' \| 'III' \| 'IV'` | Roman numeral |
| `codeLabel` | `string` | Non-empty monospace label |
| `title` | `string` | Non-empty principle title |
| `description` | `string` | Non-empty prose in `my-voice` |
| `footerLeft` | `string` | Non-empty metric/attribute |
| `footerRight` | `string` | Non-empty metric/attribute |

### `CareerMilestone`
| Field | Type | Constraints |
| --- | --- | --- |
| `id` | `string` | Unique non-empty slug |
| `roleAndOrganization` | `string` | Non-empty title (e.g., `Sngular — Senior FullStack Developer`) |
| `period` | `string` | Non-empty verified date range |
| `contextLabel` | `string` | Non-empty uppercase context line |
| `paragraphs` | `readonly string[]` | 1 to 3 non-empty paragraphs in `my-voice` |
| `tags` | `readonly string[]` | 1 to 6 non-empty technology/domain tags |
| `markerTone` | `MilestoneMarkerTone` | Visual node tone |

### `ToolboxItem` & `ToolboxShelf`
- `ToolboxItem`: `{ index: string ('01'..'04'), name: string, note: string }`
- `ToolboxShelf`:
  | Field | Type | Constraints |
  | --- | --- | --- |
  | `id` | `string` | Unique non-empty slug |
  | `title` | `string` | Non-empty category title |
  | `iconKey` | `'layers' \| 'database' \| 'compass'` | Semantic icon identifier |
  | `tone` | `AboutAccentTone` | `'primary' \| 'secondary' \| 'tertiary'` |
  | `items` | `readonly ToolboxItem[]` | Exactly 4 items |
  | `priorityNote` | `string` | Non-empty footer priority statement |

### `ConnectionBridgeCard`
| Field | Type | Constraints |
| --- | --- | --- |
| `id` | `string` | Unique non-empty slug |
| `eyebrow` | `string` | Non-empty uppercase category label |
| `title` | `string` | Non-empty heading |
| `description` | `string` | Non-empty paragraph in `my-voice` |
| `highlights` | `readonly string[]` | Exactly 3 concise bullet strings |
| `tone` | `'primary' \| 'secondary'` | Semantic card accent |
| `primaryAction` | `AboutActionLink` | Validated primary CTA |
| `secondaryAction` | `AboutActionLink \| undefined` | Optional validated secondary link (e.g., LinkedIn) |

### `AboutViewModel`
Aggregates all 5 sections:
- `hero: AboutHeroProfile`
- `manifesto: { eyebrow: string; title: string; lead: string; principles: readonly ManifestoPrinciple[] }` (exactly 4 principles)
- `timeline: { eyebrow: string; title: string; lead: string; milestones: readonly CareerMilestone[] }` (4 verified milestones)
- `toolbox: { eyebrow: string; title: string; lead: string; shelves: readonly ToolboxShelf[] }` (exactly 3 shelves)
- `bridge: { clientsCard: ConnectionBridgeCard; communityCard: ConnectionBridgeCard }`

### `AboutViewResult`
- Discriminated union: `{ status: 'ok'; data: AboutViewModel } | { status: 'error'; message: string }`

## Deterministic Domain Invariants (`aboutValidation.ts`)

1. **URL Safety**: Rejects `javascript:`, `data:`, `vbscript:`, `http://`, protocol-relative `//`, and blank strings. Allows only internal `/` paths or `https://` URLs.
2. **Local Portrait Guarantee**: Portrait `src` must be a local `/images/...` path (never external Stitch/Googleusercontent URLs).
3. **Cardinality**:
   - `hero.bioParagraphs.length === 3`
   - `manifesto.principles.length === 4`
   - `timeline.milestones.length >= 4`
   - `toolbox.shelves.length === 3`, each with `items.length === 4`
   - Each bridge card has `highlights.length === 3`
4. **Copy Purity (`my-voice`)**: Domain validator can verify non-empty trimmed copy; tests additionally assert zero `!` exclamation marks and zero Lorem ipsum strings across all rendered copy.
