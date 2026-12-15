# Phase 0 Research: Vista Editorial de Servicios y Tarifas (`003-services-view`)

**Date**: 2026-12-15  
**Feature**: `003-services-view`  
**Spec**: [spec.md](./spec.md)

---

## 1. Clean Architecture Vertical Slice & Composition Root

- **Decision**: Implement the Services view as a Clean Architecture vertical slice under `src/features/services/` (`domain/`, `application/`, `infrastructure/`, `ui/`) bridged to Next.js App Router (`app/services/`) via a thin server composition root (`lib/servicesView.ts`), mirroring `src/features/post-detail/` + `lib/postDetail.ts`.
- **Rationale**: `vite.config.ts` enforces strict Oxlint `no-restricted-imports` rules prohibiting `app/**/*.tsx` and `src/**/ui/**` from importing `infrastructure/**`. Placing the wiring in `lib/servicesView.ts` keeps `app/services/page.tsx` completely decoupled from infrastructure adapters while keeping `domain/` pure (zero external dependencies) and `application/` coupled only to `domain/`.
- **Alternatives considered**:
  - Importing `infrastructure/` directly inside `app/services/page.tsx` — rejected because `vite.config.ts` blocks `infrastructure/**` imports in `app/**/*.tsx`.
  - Storing catalog data directly inside React UI components — rejected because it violates `FR-011`, `FR-013`, and Clean Architecture boundaries, making domain invariants and error-recovery untestable in isolation.

---

## 2. Single Source of Truth for Availability & Catalog Data

- **Decision**: Define the structured Spanish services catalog (availability, 3 pillars, 4 modalities × 4 deliverables, 4 execution steps, 2 × 4 fit criteria, 5 FAQs, and direct contact/author profile) in a dedicated infrastructure catalog module (`src/features/services/infrastructure/staticServicesRepository.ts`) implementing the `ServicesRepository` port (`src/features/services/application/servicesRepository.ts`), and validate every invariant in `src/features/services/domain/servicesValidation.ts` inside the `getServicesView` use case.
- **Rationale**:
  - Guarantees a single source of truth for `AtelierAvailability` (`disponible` | `limitado` | `completo`) consumed identically by both the opening header card ("Estado del Atelier") and the closing author seal card (`SC-005`).
  - Centralizes domain validation (strict email format, `https://` or `/contact` booking URL sanitization, exact collection cardinalities, max 1 highlighted modality) so corrupt or malformed catalog/config data is deterministically caught and mapped to typed `GetServicesViewResult` error states (`FR-011`, `FR-013`).
- **Alternatives considered**:
  - Loading from external CMS / database — rejected as unnecessary operational complexity; the portfolio uses static versioned data (like `mdposts/` and `seed-articles.json`) and benefits from deterministic SSR/SSG with zero network latency.

---

## 3. Centralized Typed Environment Configuration for Optional Booking URL

- **Decision**: Add an optional `SERVICES_BOOKING_URL: string` field to `Env` in `src/config/env.ts` (reading `NEXT_PUBLIC_SERVICES_BOOKING_URL` or `SERVICES_BOOKING_URL`, defaulting to `''`). The infrastructure adapter reads `env.SERVICES_BOOKING_URL` and passes it to the domain validator (`resolveBookingUrl`), which accepts `/contact` (or safe relative paths starting with `/`) or valid `https://` URLs, and safely falls back to `/contact` for empty, malformed, or unsafe schemes (`javascript:`, `data:`, `http://`).
- **Rationale**: Complies with `AGENTS.md` §2 (zero direct `process.env` access outside `src/config/env.ts`, enforced by `.specify/scripts/bash/check-env-config.sh`) and satisfies `FR-010`, `FR-011`, and Resilience Scenario 3 (`EC-03`).
- **Alternatives considered**:
  - Hardcoding `/contact` without config support — rejected because `spec.md` explicitly requires supporting an optional validated `https://` external booking URL with safe fallback to `/contact`.

---

## 4. Global Navigation Active State & Home CTA Wiring

- **Decision**:
  1. Extract a small client navigation subcomponent (`components/Header/HeaderNav.tsx`) using `usePathname()` from `next/navigation` (defaulting safely when `pathname` is `null` in unit test environments) to render active-link styling (`text-primary font-medium` + `aria-current="page"`) for `/` ("Artículos"), `/services` ("Servicios"), and `/about` ("Sobre mí") in both desktop nav and the mobile `Sheet` menu.
  2. Update `components/Header/Header.tsx` to use `/services` instead of `/#servicios`.
  3. Update `src/features/home/ui/ServicesShowcase.tsx` primary CTA `"Ver servicios y disponibilidad"` from `/contact` to `/services`.
- **Rationale**: Satisfies `FR-002` and `SC-001` (1-click navigation from header or home showcase with active state highlighting) while keeping `__tests__/Header.test.tsx` and `__tests__/EditorialHome.test.tsx` 100% green without modifying existing test files.
- **Alternatives considered**:
  - Converting all of `Header.tsx` to `'use client'` — viable, but isolating active-path state in `HeaderNav.tsx` keeps the branding/image shell minimal and adheres to atomic component design.

---

## 5. Accessible FAQ Accordion & Anchor Scroll Under Sticky Header

- **Decision**:
  - Build `FaqAccordion.tsx` as an interactive client component with all 5 items initialized collapsed (`openIds` empty `Set`). Each trigger is a native `<button type="button">` with `aria-expanded`, `aria-controls`, and keyboard support (`Enter`/`Space` natively handled by `<button>`), toggling independently with a rotating chevron indicator (`motion-reduce:transition-none`).
  - Place `id="contacto-directo"` with `scroll-mt-28` on the closing `"Atelier Directo"` section. Modality card CTAs use `<a href="#contacto-directo">`, relying on `app/globals.css`'s global `html { scroll-behavior: smooth; scroll-padding-top: 6rem; }` and `@media (prefers-reduced-motion: reduce) { scroll-behavior: auto !important; }`.
- **Rationale**: Native `<button>` + `<a href="#contacto-directo">` provides zero-JS fallback, full keyboard/screen-reader accessibility (`FR-009`, `FR-012`), deterministic reduced-motion compliance, and clears the `h-20` (`5rem`) sticky header without covering the section title (`EC-06`).
- **Alternatives considered**:
  - Using native `<details>`/`<summary>` — rejected because explicit `aria-expanded` and `aria-controls` attributes required by `spec.md` US3-S3 are cleaner and more reliably tested on `<button>` + region pairs.

---

## 6. Author Portrait Fallback & CLS = 0 Stability

- **Decision**: Reuse the proven `AuthorAvatar` pattern from `002-post-detail-view` inside a dedicated `ServicesAuthorSeal.tsx` (with a small client portrait subcomponent `AuthorPortrait.tsx`) that renders `siteConfig.siteImage` (`https://github.com/victor-aunon.png?size=200`) with explicit `width`/`height` dimensions and an `onError` state fallback to a typographic `VA` initials badge in the exact same square/rounded container dimensions (`w-14 h-14`).
- **Rationale**: Guarantees `CLS = 0` (`EC-02`, `EC-10`, `FR-014`) with zero broken image icons when offline or if the portrait URL fails to load.
- **Alternatives considered**:
  - Using `next/image` without error fallback — rejected because network failures still render a broken/empty frame without deterministic `VA` initials fallback.

---

## 7. Design System & Token Alignment (Atelier Digital)

- **Decision**: Use exclusively the existing Atelier Digital `@theme` semantic tokens in `app/globals.css`:
  - Surfaces: `bg-surface`, `bg-surface-container-low`, `bg-surface-container`, `bg-surface-container-high`, `bg-surface-bright`
  - Ink & borders: `text-on-surface`, `text-on-surface-variant`, `text-outline`, `border-outline-variant`
  - Accents: `primary` (`#ffcd8b`), `primary-container` (`#e2b170`), `on-primary-container` (`#291800`), `secondary` (`#becca3`), `secondary-container` (`#414d2e`), `tertiary` (`#ffcc9b`)
  - Typography: `font-serif` (Newsreader), `font-sans` (Epilogue), `font-mono` (JetBrains Mono)
  - Optional subtle glow wrapper: reuse `BorderGlowWrapper` only where it enhances hierarchy without violating reduced-motion or token rules (e.g., highlighted Modality B card or availability card).
- **Rationale**: Ensures 100% visual cohesion with `001-atelier-digital-home` and `002-post-detail-view`, zero raw hex colors, zero arbitrary Tailwind brackets, and zero ghost CSS classes.
