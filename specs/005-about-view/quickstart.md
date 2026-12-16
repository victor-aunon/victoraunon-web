# Quickstart Validation Guide: `005-about-view`

**Feature**: Vista Editorial Sobre Mí & Trayectoria (`/sobre-mi` y `/about`)  
**Spec**: [spec.md](./spec.md) | **Data Model**: [data-model.md](./data-model.md) | **Contract**: [contracts/about-view-contract.md](./contracts/about-view-contract.md)

## Prerequisites

- Node.js 24+ and installed workspace dependencies (`node_modules/` present).

## Automated Validation Commands

1. **Static quality, lint, formatting, types, and architectural boundaries**:
   ```bash
   vp check
   ```
   Expected: 0 errors, 0 warnings.

2. **Unit & component test suites**:
   ```bash
   vp test --run
   ```
   Expected: All existing suites plus `__tests__/aboutDomain.test.ts`, `__tests__/getAboutView.test.ts`, and `__tests__/EditorialAboutView.test.tsx` pass.

3. **Environment & CSS ghost-class guards**:
   ```bash
   bash .specify/scripts/bash/check-env-config.sh
   bash .specify/scripts/bash/check-ghost-classes.sh
   ```
   Expected: Both exit `0`.

## Manual Verification Scenarios (Dev Server)

Start the dev server (`npm run dev`) and verify:

1. **Dual-route parity**: Visit `http://localhost:3000/sobre-mi` and `http://localhost:3000/about`. Both return HTTP 200, render identical content, and highlight "Sobre mí" (`aria-current="page"`) in desktop and mobile navigation.
2. **Portrait & fallback**: Confirm the hero portrait loads `/images/aboutme/recorte_cuadrado_lavanda.jpg` cleanly with seal `VA / 2026` and coordinates `39°28'N 0°22'W`.
3. **Content & voice**: Confirm all 4 verified LinkedIn career milestones, 4 manifesto principles, 3 stack shelves, and 2 connection bridge cards appear in Spanish without Lorem ipsum, exclamation marks, or emojis.
4. **Links**: Confirm `/services`, `https://github.com/victor-aunon`, and `https://www.linkedin.com/in/angelaunon/?locale=es-ES` resolve properly.
5. **Responsive & reduced motion**: Check viewports `375px`, `768px`, and `1280px` (`0 px` horizontal overflow) and toggle `prefers-reduced-motion: reduce` in DevTools.
