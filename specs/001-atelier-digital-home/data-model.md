# Data Model: Atelier Digital Home & Design System

## Entities

### 1. EditorialCategory
- **Type**: `'tutoriales' | 'proyectos' | 'opinion'`
- **EditorialFilter**: `'all' | EditorialCategory`

### 2. PostMetadata (extended in `types/Post.ts`)
- Existing fields: `slug`, `title`, `author`, `excerpt`, `description`, `date`, `tags`, `readTime`, `imageUrl?`, `imageBlurUrl?`, `videoUrl?`
- New optional fields:
  - `category?: EditorialCategory` — explicit editorial section from MDX frontmatter
  - `status?: string` — optional project status badge (e.g. `"En producción"`, `"Código abierto"`)

### 3. EditorialArticle (Domain View Model)
- Derived from `PostMetadata` via `toEditorialArticle(post)`:
  - All `PostMetadata` fields
  - `category: EditorialCategory` (guaranteed via deterministic fallback)
  - `topicLabel: string` (primary technology/topic label derived from tags)
  - `formattedDate: string` (Spanish `"Mes YYYY"`, e.g. `"Octubre 2024"`)

### 4. SeedArticleDefinition
- `filename`: string prefixed with `seed-` and ending in `.mdx`
- `slug`, `title`, `date`, `author`, `excerpt`, `category`, `tags`, `status?`, `body`
- Rendered into valid frontmatter + MDX content consumable directly by `lib/mdx.ts`.
