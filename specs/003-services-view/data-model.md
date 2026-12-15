# Phase 1 Data Model: Vista Editorial de Servicios y Tarifas (`003-services-view`)

**Date**: 2026-12-15  
**Feature**: `003-services-view`  
**Spec**: [spec.md](./spec.md)

---

## 1. Domain Entities (`src/features/services/domain/servicesTypes.ts`)

All entities are immutable (`readonly`) pure TypeScript value objects with zero framework or infrastructure dependencies.

### `AvailabilityStatus`

```ts
export type AvailabilityStatus = 'disponible' | 'limitado' | 'completo';
```

- **Visual & Behavioral Semantics**:
  - `disponible`: Positive sage accent (`secondary`), live pulse indicator enabled (respecting `prefers-reduced-motion`).
  - `limitado`: Warm ochre/amber accent (`primary`), live pulse indicator enabled (respecting `prefers-reduced-motion`).
  - `completo`: Muted neutral/outline accent (`outline`), pulse animation **disabled** (`shouldPulse = false`), contact CTAs remain active for waitlist/future inquiries.

### `AtelierAvailability`

Single source of truth consumed by both `ServicesHeroHeader` ("Estado del Atelier") and `DirectContactSection` (Author personal seal card).

| Field | Type | Required | Invariant |
| :--- | :--- | :---: | :--- |
| `status` | `AvailabilityStatus` | Yes | Must belong to `'disponible' \| 'limitado' \| 'completo'` |
| `headline` | `string` | Yes | Non-empty trimmed string (e.g. `"Disponible para 1 nuevo proyecto"`) |
| `authorBadgeLabel` | `string` | Yes | Non-empty trimmed summary label for author seal card |
| `responseGuarantee` | `string` | Yes | Non-empty trimmed string (`"< 24h laborables"`) |
| `ndaGuarantee` | `string` | Yes | Non-empty trimmed string (`"Acuerdo NDA previo disponible"`) |

### `CraftsmanshipPillar`

| Field | Type | Required | Invariant |
| :--- | :--- | :---: | :--- |
| `id` | `string` | Yes | Non-empty unique identifier |
| `icon` | `'direct' \| 'code' \| 'performance'` | Yes | Semantic icon key mapped in UI layer |
| `title` | `string` | Yes | Non-empty trimmed string |
| `description` | `string` | Yes | Non-empty trimmed string |
| `closingTag` | `string` | Yes | Non-empty trimmed closing metadata tag |

### `ServiceModality`

| Field | Type | Required | Invariant |
| :--- | :--- | :---: | :--- |
| `id` | `string` | Yes | Non-empty unique identifier |
| `code` | `'A' \| 'B' \| 'C' \| 'D'` | Yes | Distinct modality code across the 4 modalities |
| `title` | `string` | Yes | Non-empty trimmed string |
| `summary` | `string` | Yes | Non-empty trimmed fit summary |
| `featured` | `boolean` | Yes | At most **1** modality in the catalog may have `featured: true` (Modality B) |
| `badgeLabel` | `string \| undefined` | No | Optional highlight badge (`"Modalidad más demandada"` on featured card; omitted cleanly when absent) |
| `deliverables` | `readonly string[]` | Yes | Exactly **4** non-empty trimmed deliverable strings |
| `ctaLabel` | `string` | Yes | Non-empty trimmed action button label |

### `ExecutionStep`

| Field | Type | Required | Invariant |
| :--- | :--- | :---: | :--- |
| `order` | `'01' \| '02' \| '03' \| '04'` | Yes | Sequential 2-digit step number |
| `title` | `string` | Yes | Non-empty trimmed string |
| `description` | `string` | Yes | Non-empty trimmed string |
| `metricLabel` | `string` | Yes | Non-empty trimmed footer label (e.g. `"DURACIÓN: 30 MINUTOS"`) |

### `FitCriterionGroup`

| Field | Type | Required | Invariant |
| :--- | :--- | :---: | :--- |
| `tone` | `'positive' \| 'negative'` | Yes | Exactly 1 `'positive'` group and 1 `'negative'` group |
| `title` | `string` | Yes | Non-empty trimmed heading (`"Encajamos a la perfección si:"` / `"No soy tu opción ideal si:"`) |
| `items` | `readonly string[]` | Yes | Exactly **4** non-empty trimmed criteria strings |

### `FaqEntry`

| Field | Type | Required | Invariant |
| :--- | :--- | :---: | :--- |
| `id` | `string` | Yes | Non-empty unique slug/id (used for `aria-controls` panel ID) |
| `question` | `string` | Yes | Non-empty trimmed string |
| `answer` | `string` | Yes | Non-empty trimmed string |
| `defaultOpen` | `boolean` | Yes | Defaults to `false` (all 5 FAQs start collapsed per US3-S3) |

### `DirectContactProfile`

| Field | Type | Required | Invariant |
| :--- | :--- | :---: | :--- |
| `email` | `string` | Yes | Must pass strict email format validation (`hola@victoraunon.com`) |
| `bookingUrl` | `string` | Yes | Validated via `resolveBookingUrl`: internal relative path (default `'/contact'`) or `https://` URL; unsafe schemes (`javascript:`, `data:`, `http://`) fall back to `'/contact'` |
| `bookingIsExternal` | `boolean` | Yes | `true` iff `bookingUrl` starts with `'https://'`; controls `target="_blank"` + `rel="noopener noreferrer"` |
| `bookingCtaLabel` | `string` | Yes | Non-empty trimmed string (`"Agendar llamada de 20 min"`) |
| `administrativeNotes` | `readonly string[]` | Yes | Non-empty list (EU billing, EUR/USD/Stablecoins, standard NDA) |
| `authorName` | `string` | Yes | Non-empty trimmed string (`"Víctor Auñón"`) |
| `authorRole` | `string` | Yes | Non-empty trimmed string (`"Ingeniero & Consultor Principal"`) |
| `authorQuote` | `string` | Yes | Non-empty trimmed editorial quote |
| `authorLocation` | `string` | Yes | Non-empty trimmed string (`"BASE: ESPAÑA (CET)"`) |
| `authorPortraitUrl` | `string \| undefined` | No | Optional safe URL (`https://` or `/...`); invalid URLs omitted so UI renders initials fallback |
| `authorInitials` | `string` | Yes | Derived or explicit non-empty 2-char initials (`"VA"`) |

### `ServicesViewModel` (Aggregate Root)

```ts
export interface ServicesViewModel {
  readonly contextLabel: string;
  readonly referenceCode: string;
  readonly headlinePrefix: string;
  readonly headlineEmphasis: string;
  readonly headlineSuffix: string;
  readonly leadCopy: string;
  readonly availability: AtelierAvailability;
  readonly pillars: readonly CraftsmanshipPillar[];
  readonly modalitiesIntro: string;
  readonly modalities: readonly ServiceModality[];
  readonly executionSteps: readonly ExecutionStep[];
  readonly fitGroups: readonly [FitCriterionGroup, FitCriterionGroup];
  readonly faqs: readonly FaqEntry[];
  readonly contactProfile: DirectContactProfile;
}
```

---

## 2. Domain Validation Rules & Cardinality Invariants (`servicesValidation.ts`)

| Rule ID | Check | Behavior on Violation |
| :--- | :--- | :--- |
| **INV-01** | `availability.status` in `{'disponible', 'limitado', 'completo'}` | Throws typed `ServicesDomainError('INVALID_AVAILABILITY')` |
| **INV-02** | `pillars.length === 3` and every pillar has non-empty fields | Throws `ServicesDomainError('INVALID_PILLARS_CARDINALITY')` |
| **INV-03** | `modalities.length === 4`, every modality has `deliverables.length === 4` non-empty items, and `modalities.filter(m => m.featured).length <= 1` | Throws `ServicesDomainError('INVALID_MODALITIES')` |
| **INV-04** | `executionSteps.length === 4` with sequential orders `'01'..'04'` | Throws `ServicesDomainError('INVALID_EXECUTION_STEPS')` |
| **INV-05** | `fitGroups` has 1 `'positive'` + 1 `'negative'` group, each with `items.length === 4` non-empty items | Throws `ServicesDomainError('INVALID_FIT_GROUPS')` |
| **INV-06** | `faqs.length === 5`, unique IDs, non-empty question & answer | Throws `ServicesDomainError('INVALID_FAQS')` |
| **INV-07** | `contactProfile.email` matches strict RFC-safe email regex (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`) | Throws `ServicesDomainError('INVALID_EMAIL')` |
| **INV-08** | `resolveBookingUrl(raw)` allows `/contact` (or relative path `/...` without `//`) or valid `https://` URL | Any empty, malformed, or unsafe URL (`javascript:`, `data:`, `http://`, `//evil`) safely resolves to `'/contact'` with `bookingIsExternal: false` (never crashes, never emits unsafe `href`) |
| **INV-09** | `isAvailabilityPulsing(status)` returns `status !== 'completo'` | Disables pulse animation on `'completo'` while keeping CTAs active |
