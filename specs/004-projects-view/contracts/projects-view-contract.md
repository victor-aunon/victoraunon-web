# Contracts: Vista Editorial de Proyectos & Artefactos de Taller

**Feature**: `004-projects-view` | **Date**: 2026-12-15

## 1. Application Port (`src/features/projects/application/projectsRepository.ts`)

```ts
export interface ProjectsRepository {
  loadCatalog(): Promise<ProjectsCatalogInput>;
}

export type GetProjectsViewResult =
  | { readonly status: 'ok'; readonly data: ProjectsViewModel }
  | { readonly status: 'error'; readonly code: 'VALIDATION_ERROR' | 'STORAGE_ERROR'; readonly message: string };
```

## 2. Application Use Case (`src/features/projects/application/getProjectsView.ts`)

- **Signature**: `getProjectsView(repository: ProjectsRepository): Promise<GetProjectsViewResult>`
- **Behavior**:
  1. Calls `await repository.loadCatalog()`.
  2. Runs `validateProjectsCatalog(raw)` from `domain/projectsValidation.ts`.
  3. Returns `{ status: 'ok', data }`.
  4. Catches `ProjectsValidationError` -> `{ status: 'error', code: 'VALIDATION_ERROR', message }`.
  5. Catches unexpected repository errors -> `{ status: 'error', code: 'STORAGE_ERROR', message }` (never leaking raw stack traces to UI).

## 3. Composition Root (`lib/projectsView.ts`)

- **Signature**: `loadProjectsView(): Promise<GetProjectsViewResult>`
- **Behavior**: Wires `staticProjectsRepository` into `getProjectsView`. Keeps `app/proyectos/page.tsx` free of `infrastructure/` imports.

## 4. Next.js App Router Delivery (`app/proyectos/`)

| File | Responsibility |
|---|---|
| `app/proyectos/layout.tsx` | Exports `metadata` (`Proyectos & Artefactos de Taller · Víctor Auñón`, OpenGraph, canonical `https://victoraunon.com/proyectos`) |
| `app/proyectos/page.tsx` | Async Server Component invoking `loadProjectsView()`; renders `<EditorialProjectsView data={result.data} />` on `ok` or `<ProjectsErrorState />` on `error` |
| `app/proyectos/error.tsx` | Client error boundary rendering `<ProjectsErrorState onRetry={reset} />` |
| `app/proyectos/loading.tsx` | CLS-safe editorial skeleton mirroring hero + 3 featured cards + 4 Bento cards |

## 5. Global Navigation Contract (`components/Header/HeaderNav.tsx`)

- Updates the `"Proyectos"` entry in `NAV_ITEMS`:
  - `href`: `'/proyectos'`
  - `label`: `'Proyectos'`
  - `matchPath`: `'/proyectos'`
- Both desktop and mobile nav highlight `"Proyectos"` with `aria-current="page"` when `pathname === '/proyectos'` or `pathname.startsWith('/proyectos/')`.

## 6. UI Motion & Accessibility Contract

- **Motion parity with `/services`**:
  - `<ReadingHorizon />` mounted at top of `<EditorialProjectsView />`.
  - Hero context bar includes `.atelier-rule-draw` hairline; H1 italic emphasis uses `.atelier-editorial-focus`.
  - `<ScrollReveal>` wraps each section below the hero (`FeaturedProjectsSection`, `WorkshopToolsSection`, `CollaborationBridgeSection`).
  - Interactive cards use `.atelier-hover-shell` + `.atelier-hover-surface`; action controls use `.atelier-pressable`.
- **Filter Tabs**:
  - Uses `role="group"` / `aria-label="Filtrar proyectos por categoría"` with `<button type="button" aria-pressed={isActive}>` for each of the 5 tabs.
  - Empty filter state exposes a `"Ver todos los artefactos"` `<button type="button">` that resets the filter to `'all'`.
- **Micro-Interaction Sandbox (`MicroInteractionSandbox.tsx`)**:
  - 3 `<button type="button">` nodes (`Elastic Spring`, `Damped Motion`, `Inertial Snap`) with accessible labels, active press feedback, and a polite status announcement (`aria-live="polite"`) indicating the triggered physics profile.
- **Editorial Image Fallback (`EditorialImageVisual.tsx`)**:
  - Fixed `h-56` container (`CLS = 0`). If `imageSrc` is empty or triggers `onError`, renders `.atelier-card-fallback` with typographic monogram and keeps both bottom overlay badges visible.
