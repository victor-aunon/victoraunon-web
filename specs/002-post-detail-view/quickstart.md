# Quickstart & Validation Guide: Vista Editorial de Detalle de Artículo (`002-post-detail-view`)

## Prerequisites

- Node.js 22+ and project dependencies installed (`node_modules/` present).
- Seed articles generated in `mdposts/`.

## 1. Regenerate Seed Articles (Including Showcase Essay)

```bash
npm run seed:posts -- --force
```

**Expected outcome**: `mdposts/seed-pipeline-render-canvas.mdx` is created/updated with the full 5-section Spanish technical essay, 3-stage architecture diagram frontmatter, repository metadata, 2 copyable code blocks, pull quote, `<FieldNote>`, and `<MetricsPanel>`.

## 2. Run Automated Quality & Unit Test Gates

```bash
# Static quality check (formatting, Oxlint, Clean Architecture boundaries, strict types)
vp check

# Full unit & component test suite
vp test --run

# Spec Kit quality gate (without production build, per workspace rules)
bash .specify/scripts/bash/check-quality-gate.sh --skip-build
```

**Expected outcome**:
- 0 lint, formatting, type, or architectural boundary errors.
- All pre-existing tests (including `__tests__/Article.test.tsx`) pass without regressions (`SC-005`).
- All new `post-detail` domain, application, infrastructure, and UI tests pass.

## 3. Manual / Visual Verification Scenarios (Dev Server)

Start the Next.js development server:

```bash
npm run dev
```

Verify the following end-to-end journeys at `1280px` (desktop), `768px` (tablet), and `375px` (mobile):

1. **Showcase Essay (`/posts/seed-pipeline-render-canvas`)**:
   - Header displays `"Volver a todos los artículos"`, category badge, `"Cuaderno #04"`, serif headline with italic emphasis, lead excerpt, author avatar/name/role, formatted Spanish date, reading time, and `"Compartir"` button.
   - Clicking `"Compartir"` copies the URL and announces `"¡Enlace copiado!"` for 2 seconds.
   - Featured 3-stage architecture schematic renders cleanly with caption and 0px horizontal page overflow.
   - Desktop sticky sidebar `"Sumario del Ensayo"` lists `01..05` sections and `"REPOSITORIO DEL PATRÓN"` card; clicking any section scrolls smoothly without the fixed header covering the heading.
   - Code blocks show filename headers and `"Copiar código"` -> `"Copiado"` (2s reset); pull quote, `<FieldNote>`, and 3-metric `<MetricsPanel>` render with Atelier Digital hierarchy.
   - Footer sections display the social share bar (X, LinkedIn, WhatsApp, Telegram, and `"Copiar enlace"` with cohesive monochrome Atelier Digital icons and 2s confirmation), `"Cuaderno de Taller"` with 2 other recommended articles (never self), and `"Para Fundadores y Equipos Técnicos"` linking to `/contact`.
2. **Legacy Article Compatibility (`/posts/primer-post-test`)**:
   - Opens cleanly in the Atelier Digital layout with optional blocks omitted gracefully and legacy `<CodeFrame>` / `<PostImage>` intact.
3. **404 Resilience (`/posts/slug-inexistente-404`)**:
   - Displays the controlled Atelier Digital 404 screen with a direct link back to `/` and no unhandled server error.
