# Phase 0 Research: Vista Editorial de Proyectos & Artefactos de Taller

**Feature**: `004-projects-view` | **Date**: 2026-12-15

## 1. Route Path & Global Navigation Integration

- **Decision**: Serve the view at `/proyectos` (`app/proyectos/page.tsx`) and update `components/Header/HeaderNav.tsx` item `{ href: '/#proyectos', label: 'Proyectos', matchPath: null }` to `{ href: '/proyectos', label: 'Proyectos', matchPath: '/proyectos' }`.
- **Rationale**: The user explicitly requested `/proyectos`. Updating `HeaderNav.tsx` gives active-state highlighting (`aria-current="page"`) on both desktop and mobile navigation while leaving the `#proyectos` anchor on `/` intact for home-page users.
- **Alternatives considered**:
  - Using `/projects` (English): Rejected because the user explicitly asked for `/proyectos`.
  - Keeping `/#proyectos` in `HeaderNav`: Rejected because it would prevent 1-click access to the new dedicated page.

## 2. Section Entry Animations Matching `/services`

- **Decision**: Reuse the exact shared motion primitives and CSS classes already established by `003-services-view`:
  - `components/ui/ReadingHorizon.tsx` at the top of `EditorialProjectsView`
  - `.atelier-rule-draw` on the hero context bar's bottom hairline
  - `.atelier-editorial-focus` on the italic H1 emphasis (`propósito y paciencia`)
  - `components/ui/ScrollReveal.tsx` wrapping each major section below the hero (`FeaturedProjectsSection`, `WorkshopToolsSection`, `CollaborationBridgeSection`)
  - `.atelier-hover-shell` / `.atelier-hover-surface` and `.atelier-pressable` on interactive cards and buttons
- **Rationale**: Zero duplicated CSS or JS, guaranteed visual and behavioral parity with `/services`, and built-in `prefers-reduced-motion` support already audited in `app/globals.css`.
- **Alternatives considered**:
  - Adding Framer Motion or a new animation library: Rejected — violates zero-dependency constraint and breaks visual consistency with `/services`.

## 3. Category Filtering Semantics & Dynamic Count Badge

- **Decision**:
  - Implement a pure domain helper `filterProjectsCatalog(catalog, activeCategory)` in `src/features/projects/domain/projectsFilter.ts`.
  - The `"Todos los artefactos"` badge displays `catalog.featuredProjects.length + catalog.workshopTools.length` (7 items for the initial catalog), computed dynamically rather than hardcoding `9`.
  - Selecting a category filters `featuredProjects`. When a category has `0` featured case studies (e.g., `open-source` or `consulting`), `FeaturedProjectsSection` renders a clean editorial empty state explaining the category and offering a `"Ver todos los artefactos"` reset button (and for `open-source`, pointing directly to the Workshop Tools section right below; for `consulting`, pointing to `/services`).
  - `WorkshopToolsSection` remains visible below and highlights/filters smoothly when `open-source` or `all` is active, so open-source artifacts are always immediately reachable.
- **Rationale**: Prevents misleading counts (`9` vs `7`) and avoids a dead/blank section when a visitor clicks `"Herramientas de Autor y Open Source"` or `"Consultoría y Encargo"`.
- **Alternatives considered**:
  - Hiding the entire featured section silently when empty: Rejected — feels broken to users clicking a filter tab.

## 4. Visual Panel Variants & Image Fallback (`CLS = 0`)

- **Decision**: Model the right-column visual panel as a discriminated union in the domain (`telemetry` | `editorial-image` | `micro-interaction-sandbox`):
  - `telemetry` (Kroma Engine): Pure semantic inline SVG (`aria-label` + accessible summary), zero external assets, instant render.
  - `editorial-image` (Atelier Notes): Fixed-height (`h-56`) container with `onError` state falling back to `.atelier-card-fallback` surface + crisp typographic monogram/caption while preserving the `Local OPFS Persistence` and `E2EE Peer-to-Peer` overlay badges (`CLS = 0`).
  - `micro-interaction-sandbox` (Vectra UI): Client component with 3 accessible `<button type="button">` nodes (`Elastic Spring`, `Damped Motion`, `Inertial Snap`) that trigger tactile CSS/state feedback on click or keyboard activation (`Enter`/`Space`), displaying an accessible live status or visual pulse while respecting `prefers-reduced-motion`.
- **Rationale**: Keeps each panel cleanly typed, atomic (one component per file), testable in JSDOM, and resilient to missing external assets.
- **Alternatives considered**:
  - Hardcoding external `lh3.googleusercontent.com` Stitch prototype URLs without fallback: Rejected — Stitch temporary URLs can expire or fail in offline/CI environments.

## 5. Safe Link Destinations & Reuse of `SERVICES_BOOKING_URL`

- **Decision**:
  - Reuse `env.SERVICES_BOOKING_URL` from `src/config/env.ts` in `staticProjectsRepository.ts` for the `"Agendar llamada técnica de 20 min"` button, falling back to `/contact` when unset or invalid (identical to `staticServicesRepository.ts`).
  - Validate every project and workshop tool URL in `projectsValidation.ts` so only internal paths starting with `/` (not `//`) or `https://` URLs are accepted; reject `javascript:`, `data:`, `http://`, `#`, or empty strings.
  - Map Stitch `#` placeholder links in `projectsCatalogData.ts` to valid internal routes (e.g., `/posts/...` or `/services`) and real `https://github.com/...` URLs.
- **Rationale**: Eliminates dead `#` links, enforces security invariants at the domain boundary, and avoids adding redundant environment variables.
- **Alternatives considered**:
  - Introducing a separate `PROJECTS_BOOKING_URL` env var: Rejected — the booking calendar is the same consultant's 20-min call across `/services` and `/proyectos`.
