# Research & Technical Decisions: 005-about-view

**Feature**: Vista Editorial Sobre Mí & Trayectoria (Atelier Digital)  
**Date**: 2026-12-16  
**Spec**: [spec.md](./spec.md)

## 1. Dual Route Strategy (`/sobre-mi` and `/about`)

- **Decision**: Maintain both `app/sobre-mi/` and `app/about/` as thin App Router delivery layers rendering the exact same `EditorialAboutView` (and `AboutErrorState` / loading skeleton), with `alternates.canonical` pointing to `https://victoraunon.com/sobre-mi`.
- **Rationale**: The user explicitly requested keeping both routes serving the same view without forced redirect. Sharing a single composition root (`lib/aboutView.ts`) and shared view components avoids any code duplication while canonical metadata prevents SEO duplicate-content dilution.
- **Alternatives considered**:
  - Permanent 308 redirect from `/about` to `/sobre-mi` — rejected per explicit user preference.
  - Next.js `rewrites` in `next.config.js` — rejected because `next.config.js` is a protected framework config and explicit thin route files (`app/sobre-mi/page.tsx` and `app/about/page.tsx`) are transparent, testable, and respect Clean Architecture delivery conventions.

## 2. Active Navigation Matching for Dual Routes

- **Decision**: Extend `NavItem` in `components/Header/HeaderNav.tsx` so an item can match multiple path prefixes (`matchPaths: readonly string[]`, e.g., `['/sobre-mi', '/about']`), with primary `href: '/sobre-mi'`. Also update `components/Footer/Footer.tsx` so "Sobre mí" points to `/sobre-mi` and LinkedIn points to `https://www.linkedin.com/in/angelaunon/?locale=es-ES`.
- **Rationale**: Ensures `aria-current="page"` and active visual styling work identically whether a visitor arrives at `/sobre-mi` or `/about`, and fixes the stale `/in/victoraunon/` LinkedIn URL in the footer.
- **Alternatives considered**:
  - Special-casing `/about` inside `isItemActive` with hardcoded `if` branches — rejected in favor of a declarative `matchPaths` array that stays clean and extensible.

## 3. Repository Portrait & CLS = 0 Fallback

- **Decision**: Render `/images/aboutme/recorte_cuadrado_lavanda.jpg` (existing dark-mode portrait in `public/images/aboutme/`) inside a dedicated client component `AboutPortraitCard.tsx` with `aspect-[4/5]`, `object-cover`, `priority`, and an `onError` state that renders an editorial Atelier Digital fallback surface (`VA` monogram + caption + coordinates) preserving exact container dimensions (`CLS = 0`).
- **Rationale**: Explicitly requested by the user ("Usa la fotografía que ya tienes en el repositorio (no la de Stitch)"), matches the permanent dark Atelier Digital palette, and satisfies Resilience Scenario 2.
- **Alternatives considered**:
  - Reusing `components/ProfileImage/AboutMeProfileImage.tsx` directly — rejected because it uses `objectFit: 'contain'` and `borderRadius: '10px'` inline styles without fallback handling or the Atelier frame/monogram seal.

## 4. Biographical Data Source & `my-voice` Editorial Tone

- **Decision**: Encode verified biographical data from the user's exported LinkedIn PDF (`Profile.pdf`, December 2026) in `src/features/about/infrastructure/aboutProfileData.ts`, drafted strictly in `my-voice` Spanish prose (direct opening, short 2–4 sentence paragraphs, grounded peninsular Spanish with natural tech terms, zero exclamation marks, zero emojis, zero rhetorical questions, zero AI/corporate clichés).
- **Rationale**: LinkedIn blocks anonymous crawling, `app/about/resume.json` only contained Lorem ipsum, and static typed infrastructure data validated by pure domain invariants (`aboutValidation.ts`) guarantees deterministic SSR, zero runtime I/O fragility, and 100% factual accuracy.
- **Alternatives considered**:
  - Reading `app/about/resume.json` via `fs.readFileSync` at request time — rejected because `resume.json` has an outdated Lorem ipsum schema with embedded base64 blobs and unnecessary runtime file I/O.

## 5. Atelier Digital Motion & Iconography Reuse

- **Decision**: Reuse existing shared motion primitives (`components/ui/ReadingHorizon.tsx`, `components/ui/ScrollReveal.tsx`) and existing CSS classes in `app/globals.css` (`.atelier-rule-draw`, `.atelier-editorial-focus`, `.atelier-status-settle`, `.atelier-hover-shell`, `.atelier-hover-surface`, `.atelier-pressable`, `.atelier-card-fallback`), and use `lucide-react` icons (already installed) instead of loading Google Material Symbols webfont.
- **Rationale**: Zero new dependencies, zero extra font network requests, full visual/motion parity with `/services` and `/proyectos`, and built-in `prefers-reduced-motion` support.
- **Alternatives considered**:
  - Importing Material Symbols stylesheet from Stitch HTML — rejected due to unnecessary external font payload and inconsistency with `/services` and `/proyectos` which use `lucide-react`.
