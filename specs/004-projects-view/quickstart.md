# Quickstart Validation Guide: Vista Editorial de Proyectos (`/proyectos`)

**Feature**: `004-projects-view` | **Date**: 2026-12-15

## Prerequisites

- Node.js 22+ and `node_modules/` installed (`vp install` or `npm install`)
- No new environment variables required (`SERVICES_BOOKING_URL` is optional and defaults to `/contact`)

## Automated Verification Commands

```bash
# 1. Lint, format, strict TypeScript types, and Clean Architecture boundary check
vp check

# 2. Run unit & component test suite (never run next build)
vp test --run

# 3. Scoped quality gate (without production build)
bash .specify/scripts/bash/check-quality-gate.sh --skip-build --scope=projects
```

## End-to-End Validation Scenarios

1. **Global Navigation & Active State**:
   - Open `/` and click `"Proyectos"` in desktop header and mobile drawer.
   - Expected: Navigates to `/proyectos`, `"Proyectos"` has `aria-current="page"`.
2. **Hero & Entry Animations Parity with `/services`**:
   - Load `/proyectos` and scroll down.
   - Expected: Reading horizon hairline progresses along the top; hero hairline draws and italic emphasis focuses; each section below the hero reveals once via `ScrollReveal`; enabling `prefers-reduced-motion: reduce` disables motion cleanly.
3. **Interactive Category Filtering & Empty State**:
   - Verify `"Todos los artefactos"` is active with badge `7` (3 case studies + 4 micro-tools) and displays Kroma Engine, Atelier Notes, and Vectra UI.
   - Click `"Sistemas y Gráficos Web"` -> displays Kroma Engine and Vectra UI only.
   - Click `"Local-First y Datos"` -> displays Atelier Notes only.
   - Click `"Consultoría y Encargo"` -> displays editorial empty state with `"Ver todos los artefactos"` reset button that restores all 3 case studies.
4. **Visual Panels & Resilient Image Fallback**:
   - Kroma Engine: SVG telemetry chart (`120.0 FPS`, `Meta 8.3ms`) and 3 metrics.
   - Atelier Notes: Editorial image with `Local OPFS Persistence` and `E2EE Peer-to-Peer` badges; simulating image error swaps cleanly to typographic fallback with `CLS = 0`.
   - Vectra UI: Clicking or pressing `Enter`/`Space` on `Elastic Spring`, `Damped Motion`, and `Inertial Snap` triggers tactile feedback and updates the accessible status note.
5. **Workshop Tools Bento Grid & Collaboration Bridge**:
   - Verify 4 open-source cards (`fast-canvas-recorder`, `minimal-crdt`, `caustic-shader-glsl`, `sqlite-opfs-starter`) with stack badge, star count, monospace title, description, and safe external links.
   - Verify `"Consultar servicios y modelos de trabajo"` -> `/services` and `"Agendar llamada técnica de 20 min"` -> `/contact` (or validated `https://` booking URL).
6. **Responsive & Accessibility Check**:
   - Inspect at `375px`, `768px`, and `1280px+`: `0px` horizontal overflow, visible focus rings on keyboard navigation, WCAG AA contrast.

## Reference Artifacts

- Domain model & invariants: [data-model.md](./data-model.md)
- Ports, route & UI contracts: [contracts/projects-view-contract.md](./contracts/projects-view-contract.md)
