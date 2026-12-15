# Phase 1 Contracts: Vista Editorial de Servicios y Tarifas (`003-services-view`)

**Date**: 2026-12-15  
**Feature**: `003-services-view`  
**Data Model**: [data-model.md](../data-model.md)

---

## 1. Application Port Contract (`src/features/services/application/servicesRepository.ts`)

```ts
import type { ServicesViewModel } from '../domain/servicesTypes';

export type ServicesRepositoryReadResult =
  | { readonly status: 'ok'; readonly rawCatalog: ServicesViewModel }
  | { readonly status: 'storage_error'; readonly reason: string };

export interface ServicesRepository {
  readCatalog(): Promise<ServicesRepositoryReadResult>;
}

export type GetServicesViewResult =
  | { readonly status: 'ok'; readonly data: ServicesViewModel }
  | { readonly status: 'error'; readonly code: 'storage_error' | 'validation_error' };
```

---

## 2. Application Use Case Contract (`src/features/services/application/getServicesView.ts`)

```ts
export async function getServicesView(
  repository: ServicesRepository,
): Promise<GetServicesViewResult>;
```

- **Behavior**:
  1. Calls `repository.readCatalog()`.
  2. If `status === 'storage_error'` or the repository rejects unexpectedly, returns `{ status: 'error', code: 'storage_error' }` (never leaks internal stack traces).
  3. Passes `rawCatalog` through `validateServicesViewModel(rawCatalog)` from `domain/servicesValidation.ts`.
  4. If domain validation fails, catches `ServicesDomainError` and returns `{ status: 'error', code: 'validation_error' }`.
  5. Otherwise returns `{ status: 'ok', data: validatedModel }`.

---

## 3. Server Composition Root Contract (`lib/servicesView.ts`)

```ts
export async function loadServicesView(): Promise<GetServicesViewResult>;
```

- Wires `staticServicesRepository` into `getServicesView`.
- Keeps `app/services/page.tsx` completely free of `src/features/services/infrastructure/` imports (required by `vite.config.ts` Oxlint architectural rules).

---

## 4. Next.js Route Delivery Contract (`app/services/`)

| File | Responsibility |
| :--- | :--- |
| `app/services/layout.tsx` | Exports Next.js `Metadata` (Spanish title `"Servicios y Tarifas · Víctor Auñón"`, editorial description, canonical `/services`, OpenGraph). |
| `app/services/page.tsx` | Server Component invoking `loadServicesView()`. Renders `<EditorialServicesView data={result.data} />` on `ok`, or `<ServicesErrorState />` on `error`. |
| `app/services/error.tsx` | Client Error Boundary (`'use client'`) rendering `<ServicesErrorState onRetry={reset} />` with zero stack-trace exposure (`FR-013`). |
| `app/services/loading.tsx` | CLS-safe Atelier Digital skeleton reserving hero, pillars, and modalities geometry. |

---

## 5. UI Component Contracts (`src/features/services/ui/`)

Strictly one React component per file:

| Component | Props | Key Accessibility & Layout Contract |
| :--- | :--- | :--- |
| `AvailabilityBadge` | `{ availability: AtelierAvailability; variant: 'header' \| 'compact' }` | Synchronizes status color & label from single `AtelierAvailability` source; pulse disabled when `status === 'completo'` or `prefers-reduced-motion`. |
| `ServicesHeroHeader` | `{ data: ServicesViewModel }` | Context top bar (`Oferta de Consultoría` / `Tarifario & Modalidades N° 03`), italic-accented `<h1>`, lead copy, `"Estado del Atelier"` card with `< 24h laborables` & NDA guarantee. |
| `CraftsmanshipPillars` | `{ pillars: readonly CraftsmanshipPillar[] }` | `"01 / Principios Fundacionales"` — 3-column desktop (`md:grid-cols-3`), 1-column mobile, 0px overflow. |
| `ModalityCard` | `{ modality: ServiceModality }` | Renders code (`Modalidad A..D`), optional `"Modalidad más demandada"` badge (omitted cleanly when absent), 4 deliverables, and `<a href="#contacto-directo">` CTA (primary accent on featured Modality B). |
| `ServiceModalitiesSection` | `{ intro: string; modalities: readonly ServiceModality[] }` | `"02 / Tarifas Transparentes"` — responsive `grid-cols-1 md:grid-cols-2 xl:grid-cols-4`. |
| `ExecutionMethodologySection` | `{ steps: readonly ExecutionStep[] }` | `"03 / Metodología de Ejecución"` — 4 numbered cards (`01`–`04`) with footer duration/deadline/cadence/warranty label. |
| `FitCriteriaSection` | `{ fitGroups: readonly [FitCriterionGroup, FitCriterionGroup] }` | `"04 / Calificación de Interés"` — symmetric 2-column grid (`grid-cols-1 md:grid-cols-2`) with distinct positive (`secondary`) vs negative (`tertiary`/alert) indicators and 4 numbered items each. |
| `FaqAccordion` | `{ faqs: readonly FaqEntry[] }` | `'use client'` — `"05 / Claridad Operativa"`; all 5 FAQs start collapsed; native `<button type="button">` with `aria-expanded`, `aria-controls="faq-panel-{id}"`, rotating chevron (`motion-reduce:transition-none`), independent toggle via pointer or `Enter`/`Space`. |
| `AuthorPortrait` | `{ src?: string; name: string; initials: string }` | `'use client'` — Fixed `w-14 h-14` (`56×56`) container (`CLS = 0`); falls back on error/missing `src` to typographic `VA` initials badge with identical geometry. |
| `DirectContactSection` | `{ contact: DirectContactProfile; availability: AtelierAvailability }` | `id="contacto-directo"` with `scroll-mt-28`; `mailto:hola@victoraunon.com` primary CTA, `"Agendar llamada de 20 min"` secondary CTA (`/contact` or validated `https://` URL), EU billing/currency/NDA notes, and Author personal seal card with `<AuthorPortrait />` and `<AvailabilityBadge />`. |
| `ServicesErrorState` | `{ onRetry?: () => void }` | Controlled Atelier Digital degraded state with human-readable Spanish message, optional retry button, and fallback `<Link href="/contact">` link. |
| `EditorialServicesView` | `{ data: ServicesViewModel }` | Composes all 7 editorial sections in sequence with consistent vertical rhythm. |

---

## 6. Global Navigation & Home CTA Contract

- `components/Header/HeaderNav.tsx` (`'use client'`):
  - Links: `"Artículos"` (`/`), `"Proyectos"` (`/#proyectos`), `"Servicios"` (`/services`), `"Sobre mí"` (`/about`).
  - Highlights active route via `usePathname()` (`text-primary font-medium` + `aria-current="page"`).
  - Supports both `variant="desktop"` and `variant="mobile"` (for `SheetContent`).
- `src/features/home/ui/ServicesShowcase.tsx`:
  - Primary CTA `"Ver servicios y disponibilidad"` points to `/services`.
