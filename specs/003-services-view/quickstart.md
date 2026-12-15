# Quickstart & Validation Guide: Vista Editorial de Servicios y Tarifas (`003-services-view`)

## Prerequisites

- Node.js 22+ and project dependencies installed (`node_modules/` present).
- Reference contracts: [data-model.md](./data-model.md) and [services-view-contract.md](./contracts/services-view-contract.md).

## 1. Run Automated Quality & Unit Test Gates

```bash
# Static quality check (Oxfmt, Oxlint, Clean Architecture boundaries, strict TypeScript)
vp check

# Full unit & component test suite
vp test --run

# Spec Kit quality gate (skipping production build per workspace rules)
bash .specify/scripts/bash/check-quality-gate.sh --skip-build

# Typed environment configuration guard
bash .specify/scripts/bash/check-env-config.sh
```

**Expected outcome**:
- `0` formatting, lint, type, env-config, or Clean Architecture boundary errors.
- All pre-existing tests (including `__tests__/Header.test.tsx` and `__tests__/EditorialHome.test.tsx`) pass without regressions.
- All new `services` domain, application, infrastructure, and UI tests pass.

## 2. Manual & Visual Verification Scenarios (Dev Server)

Start the Next.js development server:

```bash
npm run dev
```

Verify the following end-to-end journeys at `1280px` (desktop), `768px` (tablet), and `375px` (mobile):

1. **Navigation & Active State (`/services`)**:
   - From `/` click `"Servicios"` in the top header (or `"Ver servicios y disponibilidad"` in the home services showcase).
   - Confirm navigation lands on `/services` with the global header/footer intact and `"Servicios"` highlighted as active (`aria-current="page"`).
2. **Hero Header, Live Availability & 3 Craftsmanship Pillars**:
   - Confirm top context bar (`"Para Clientes & Fundadores — Oferta de Consultoría"` / `"Tarifario & Modalidades N° 03"`), italic-accented serif headline, lead copy, and `"Estado del Atelier"` card (`disponible`, `"< 24h laborables"`, NDA mention).
   - Confirm `"01 / Principios Fundacionales"` displays 3 pillars in 3 columns on desktop and stacked cleanly with `0px` horizontal overflow on mobile.
3. **4 Transparent Modalities & Featured Modality B**:
   - Confirm `"02 / Tarifas Transparentes"` displays Modalities A, B, C, D with 4 concrete deliverables each in a responsive 4/2/1-column grid.
   - Confirm Modality B (`"Sprint de Arquitectura & Prototipado"`) stands out with `"Modalidad más demandada"`, elevated surface, and primary accent CTA.
   - Click any modality CTA and verify smooth scroll (or instant scroll with `prefers-reduced-motion: reduce`) to `#contacto-directo` without the sticky header covering the section heading.
4. **Methodology, Fit Matrix & Accessible FAQ Accordion**:
   - Confirm `"03 / Metodología de Ejecución"` renders steps `01`–`04` with duration/deadline/cadence/warranty footers.
   - Confirm `"04 / Calificación de Interés"` renders 2 symmetric columns (4 positive vs. 4 negative criteria).
   - Confirm `"05 / Claridad Operativa"` renders all 5 FAQs initially collapsed and toggles each independently via click, `Enter`, and `Space` with updated `aria-expanded` and `aria-controls`.
5. **Direct Contact Block, Author Seal & Resilience**:
   - Confirm `"Atelier Directo"` exposes `mailto:hola@victoraunon.com`, `"Agendar llamada de 20 min"` pointing to `/contact` (or validated `https://` `SERVICES_BOOKING_URL`), and EU billing/currency/NDA notes.
   - Confirm Author personal seal card renders portrait (or `VA` initials fallback on image error with `CLS = 0`), role, quote, `BASE: ESPAÑA (CET)`, and synchronized availability status.
