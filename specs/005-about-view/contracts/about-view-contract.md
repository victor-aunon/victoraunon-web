# UI, Route & Data Contract: Vista Editorial Sobre Mí & Trayectoria (`005-about-view`)

**Feature**: `specs/005-about-view`  
**Date**: 2026-12-16

## 1. HTTP Route Contract

| Route | HTTP Status | Canonical URL | Rendered View | Nav Active Item |
| --- | --- | --- | --- | --- |
| `/sobre-mi` | `200 OK` | `https://victoraunon.com/sobre-mi` | `EditorialAboutView` | `Sobre mí` (`aria-current="page"`) |
| `/about` | `200 OK` | `https://victoraunon.com/sobre-mi` | `EditorialAboutView` (identical) | `Sobre mí` (`aria-current="page"`) |

Both routes share:
- `getAboutPageMetadata()` from `lib/aboutView.ts`
- `loadAboutView()` from `lib/aboutView.ts`
- `AboutLoadingSkeleton` (`loading.tsx`)
- `AboutErrorState` (`error.tsx` and `result.status !== 'ok'` fallback)

## 2. Navigation & Footer Contract

- **`components/Header/HeaderNav.tsx`**:
  - Desktop & mobile "Sobre mí" link points to `href="/sobre-mi"`.
  - Active matcher returns `true` for `/sobre-mi`, `/sobre-mi/*`, `/about`, and `/about/*`.
- **`components/Footer/Footer.tsx`**:
  - "Sobre mí" link points to `href="/sobre-mi"`.
  - "LinkedIn" link points to `https://www.linkedin.com/in/angelaunon/?locale=es-ES` (`target="_blank" rel="noopener noreferrer"`).

## 3. Section & Semantic Accessibility Contract

1. **Top Progress**: `<ReadingHorizon />` at top of viewport (`aria-hidden="true"`).
2. **Section 1 (Hero)**:
   - Single `<h1>` on the page inside `<section aria-labelledby="about-hero-heading">`.
   - Repository portrait `<img src="/images/aboutme/recorte_cuadrado_lavanda.jpg" ... />` inside `aspect-[4/5]` container; on image error renders accessible fallback surface with monogram `VA` preserving exact dimensions (`CLS = 0`).
3. **Section 2 (El Manifiesto del Taller)**:
   - `<h2>` heading (`id="about-manifesto-heading"`), 4 `<article>` cards (`I`–`IV`) with `<h3>` headings in responsive `grid-cols-1 md:grid-cols-2`.
4. **Section 3 (Trayectoria & Hitos de Ingeniería)**:
   - `<h2>` heading (`id="about-timeline-heading"`), `<ol>` vertical timeline with 4 `<li>` verified milestones in reverse chronological order (`Sngular`, `Sincrolab`, `Desarrollador Web Independiente`, `UPV`).
5. **Section 4 (Caja de Herramientas & Materiales)**:
   - `<h2>` heading (`id="about-toolbox-heading"`), 3 `<article>` shelf cards in `grid-cols-1 md:grid-cols-3`, each with `<h3>` heading and 4 `<ol>` numbered items (`01`–`04`).
6. **Section 5 (Doble Puente de Conexión)**:
   - `<h2>` (visually integrated or `sr-only` section landmark) + 2 `<article>` cards in `grid-cols-1 md:grid-cols-2`:
     - Clients card primary CTA -> `/services`
     - Community card primary CTA -> `https://github.com/victor-aunon` (`target="_blank" rel="noopener noreferrer"`) + secondary link -> `https://www.linkedin.com/in/angelaunon/?locale=es-ES` (`target="_blank" rel="noopener noreferrer"`).

## 4. Resilience & Error Contract

- If `loadAboutView()` returns `{ status: 'error', message }`, the page renders `<AboutErrorState />` with:
  - Controlled Spanish editorial message (no stack traces or internal errors)
  - Retry link/action (`/sobre-mi` or `reset()` in `error.tsx`)
  - Fallback link to `/contact`
