# Implementation Plan: Atelier Digital Home & Design System

**Branch**: `001-atelier-digital-home` | **Date**: 2026-12-14 | **Spec**: [spec.md](./spec.md)

## Summary

Integrate the Stitch **Atelier Digital** design system (`assets/c49740a7a8624d5ca753dbe776b0d394`) and redesign the home page after the **Home Editorial & Artículos** screen (`19c0c8e91ff64a029a3a68331e0e0b13`). Build the editorial home and seed-generation logic as a Clean Architecture vertical slice under `src/features/home/`, update global typography/color tokens and shell components (`Header`, `Footer`, `RootLayout`), extend MDX frontmatter metadata with optional editorial `category` and `status`, and provide an idempotent CLI seed script (`npm run seed:posts`) for local development.

## Technical Context

- **Framework**: Next.js 16.1.1 (App Router) + React 19.2.3 + TypeScript 5.7.3
- **Styling**: Tailwind CSS 4 (`@theme` semantic tokens in `app/globals.css`), Lucide icons
- **Typography**: `Newsreader` (serif display), `Epilogue` (humanistic sans body), `JetBrains Mono` (monospaced labels), retaining `Open Sans` export for backwards compatibility
- **Content Engine**: Local MDX files in `mdposts/` parsed via `gray-matter` + `reading-time` in `lib/mdx.ts`
- **Testing & Quality**: Vite+ (`vp check`, `vp test`), React Testing Library, JSDOM, Oxlint Clean Architecture boundary rules

## Constitution & Quality Gate Check

- **Clean Architecture Boundaries**: Pure domain logic in `src/features/home/domain/`, use cases & ports in `application/`, Node filesystem adapter in `infrastructure/`, atomic presentation components in `ui/`. No upward or cross-layer imports.
- **Function Complexity Limits**: Every function in `domain/`, `application/`, and `infrastructure/` kept under 50 lines, cyclomatic complexity <= 10, max depth <= 3, max params <= 4.
- **Styling Integrity**: All Atelier Digital colors, fonts, and ambient glow defined as semantic tokens/classes in `app/globals.css`; zero raw unsemantic colors or arbitrary brackets in Tailwind classes.
- **Atomic Design**: Strictly one component per file under `src/features/home/ui/`.
- **Impeccable UI Craft**: Includes calm empty states, fallback covers for project cards without images, `prefers-reduced-motion` support, semantic landmarks, and WCAG AA contrast.
- **Zero Gate Tampering**: Existing tests, `vite.config.ts`, and `.specify/scripts/` remain untouched.

## Project Structure

```text
app/
├── fonts.ts                          # Newsreader, Epilogue, JetBrains Mono (+ openSans)
├── globals.css                       # Atelier Digital @theme tokens, typography & ambient glow
├── layout.tsx                        # Editorial shell with Atelier Digital fonts & chrome
└── page.tsx                          # Server page loading posts & rendering EditorialHome

components/
├── Header/Header.tsx                 # Atelier Digital fixed header (preserves test contract)
└── Footer/Footer.tsx                 # Atelier Digital editorial footer (preserves test contract)

lib/mdx.ts                            # Parse optional `category` and `status` frontmatter
types/Post.ts                         # Extend PostMetadata with optional category & status

src/features/home/
├── domain/
│   ├── editorialCategory.ts          # Category types, resolution, grouping, Spanish date formatter
│   └── seedManifest.ts               # 6 realistic categorized seed articles + MDX renderer
├── application/
│   └── seedEditorialPosts.ts         # Idempotent seed & clean use case with FS port
├── infrastructure/
│   └── nodeSeedFileSystem.ts         # Node fs adapter for CLI seed script
└── ui/
    ├── EditorialHome.tsx             # Top-level client composition + filter state
    ├── EditorialHero.tsx             # Hero eyebrow, serif headline, lead, filter bar
    ├── TopicFilterBar.tsx            # Interactive category filter pills
    ├── EditorialCategorySection.tsx  # Category header + 2-column grid
    ├── EditorialArticleCard.tsx      # Tutorial & Opinion card
    ├── EditorialProjectCard.tsx      # Project case-study card with cover/fallback & tags
    ├── ServicesShowcase.tsx          # Consultancy & Services block
    └── PeriodicDispatch.tsx          # Newsletter dispatch with validation & confirmation

scripts/
└── seed-posts.mjs                    # CLI entrypoint (`npm run seed:posts` / `seed:posts:clean`)
```
