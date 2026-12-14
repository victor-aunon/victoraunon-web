# Feature Specification: Atelier Digital Home & Design System

**Feature Branch**: `001-atelier-digital-home`

**Created**: 2026-12-14

**Status**: Draft

**Input**: User description: "Quiero cambiar el aspecto de la home y el system design de la web. Para ello ve al proyecto de Stitch con id 12272469667348468104 e integra el system design 'Atelier Digital', el ejemplo de la home está en la screen llamada 'Home Editorial & Artículos'. Puedes crear un script que genere artículos semilla y así poder levantar ya una home poblada en modo dev"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Atelier Digital Visual Identity & Editorial Shell (Priority: P1)

A visitor opens the website and experiences the complete "Atelier Digital" aesthetic: warm obsidian-slate dark surfaces, burnished amber/ochre accents, herbal sage metadata highlights, hairline mineral borders, and a refined editorial typographic hierarchy pairing serif headlines, humanistic sans-serif body prose, and monospaced technical labels. Navigation and footer frame the site with quiet authority across desktop, tablet, and mobile viewports.

**Why this priority**: The design system is the visual foundation for every page and component on the site; establishing consistent color tokens, typography, spacing, and shell chrome delivers immediate brand transformation.

**Independent Test**: Open the home page and secondary pages on desktop and mobile viewports and confirm that surface tones, typography, header navigation, and footer consistently reflect the Atelier Digital palette and hierarchy without broken layouts or low-contrast text.

**Acceptance Scenarios**:

1. **Given** a visitor loads any page of the site, **When** the page renders, **Then** the canvas displays the warm dark slate background with subtle ambient warm mineral lighting, serif display headlines, readable sans-serif body text, and monospaced metadata labels.
2. **Given** a visitor views the top navigation bar on desktop, **When** they inspect navigation controls, **Then** they see the author avatar and brand mark ("Víctor Auñón"), editorial navigation links (Artículos, Proyectos, Servicios, Sobre mí), and a clear contact action ("Contáctame").
3. **Given** a visitor views the site on a mobile screen, **When** they open the mobile menu, **Then** all navigation links and social links remain accessible and readable without horizontal overflow.
4. **Given** a visitor scrolls to the bottom of any page, **When** they view the footer, **Then** they see the author summary, social and site links, legal links (Aviso legal, Política de privacidad, Política de cookies), colophon, and current-year copyright notice.

---

### User Story 2 - Categorized Editorial Home & Topic Filtering (Priority: P1)

A visitor arrives at the home page and reads the editorial hero introduction ("Bitácora de Ingeniería & Cuaderno de Taller"), then browses articles organized into three clear editorial sections — **Tutoriales Técnicos**, **Proyectos & Desglose de Arquitectura**, and **Opinión & Reflexión Crítica** — and can filter the view by topic ("Todos", "Tutoriales", "Desglose de Proyectos", "Ensayos & Opinión") to focus on the type of content they want to read.

**Why this priority**: The home page is the primary entry point of the site and showcases the author's articles and engineering craft in the exact structure defined by the "Home Editorial & Artículos" design.

**Independent Test**: Load the home page with populated articles, inspect each categorized section and its card anatomy, click each topic filter button, and click any article card to navigate to the full article view.

**Acceptance Scenarios**:

1. **Given** the home page has published articles across categories, **When** a visitor loads the home page, **Then** the editorial hero displays the eyebrow badge, main serif headline with highlighted italic phrase, lead paragraph, and topic filter pills.
2. **Given** the default "Todos" filter is active, **When** the visitor scrolls through the main editorial grid, **Then** articles are grouped under their respective category headers ("Tutoriales Técnicos", "Proyectos & Desglose de Arquitectura", "Opinión & Reflexión Crítica") in a 2-column desktop / 1-column mobile grid.
3. **Given** a visitor selects a specific topic filter (e.g., "Tutoriales"), **When** the filter activates, **Then** the active pill highlights visually and only the matching category section is displayed.
4. **Given** a visitor clicks any article card, **When** navigation completes, **Then** they arrive at that article's dedicated reading page.
5. **Given** an article belongs to the "Proyectos & Desglose de Arquitectura" category, **When** its card renders, **Then** it displays a cover visual (with a graceful fallback if no image is configured), category badge, title, summary, technology tags, and case study call-to-action.

---

### User Story 3 - Development Seed Script for Populated Home (Priority: P2)

A developer starting local development runs a single seed command that generates a realistic set of sample articles covering all three editorial categories (Tutorials, Projects/Case Studies, and Opinion/Essays) so the home page immediately renders a richly populated editorial showcase in development mode.

**Why this priority**: Without realistic categorized content locally, developers cannot visually inspect or test the full editorial home experience, category filters, or card variants during development.

**Independent Test**: Run the seed script in a local workspace, start the development server, and verify that all three editorial categories on the home page are populated with realistic articles whose detail pages open cleanly.

**Acceptance Scenarios**:

1. **Given** a local development workspace, **When** a developer runs the article seed command, **Then** at least 6 realistic editorial articles (at least 2 per category: Tutoriales, Proyectos, Opinión) are created in the content directory.
2. **Given** the seed command has already been executed, **When** the developer runs it again without force flags, **Then** existing custom articles are preserved and the operation completes cleanly without duplicating entries or failing.
3. **Given** the developer wants to clean up seeded sample articles, **When** they invoke the cleanup option, **Then** only the generated seed articles are removed while leaving non-seed articles intact.

---

### User Story 4 - Services Showcase & Periodic Dispatch Section (Priority: P2)

A prospective client or reader scrolling past the editorial articles encounters a clear consultancy/services block ("Consultoría & Desarrollo para Fundadores") highlighting three core capabilities and direct contact actions, followed by a discreet periodic dispatch subscription box ("Despacho Periódico") that provides immediate confirmation feedback when an email is submitted.

**Why this priority**: Converts editorial readership into direct client inquiries and recurring readers, matching the bottom conversion rhythm of the "Home Editorial & Artículos" screen.

**Independent Test**: Scroll to the lower half of the home page, verify the consultancy cards and links navigate to contact destinations, and submit a valid email address in the dispatch form to observe the confirmation state.

**Acceptance Scenarios**:

1. **Given** a visitor scrolls to the services section, **When** they inspect the section, **Then** they see the consultancy badge, headline, value proposition, 3 capability highlights (Prototipado rápido a producción, Auditorías de rendimiento, Diseño de interfaces a medida), and action links to get in touch.
2. **Given** a visitor enters a valid email address in the periodic dispatch form and submits it, **When** submission is processed, **Then** the form transitions cleanly to an accessible confirmation message ("Suscripción confirmada. Bienvenido al taller.").
3. **Given** a visitor submits an empty or malformed email address, **When** submission is attempted, **Then** the form prevents submission and indicates that a valid email address is required.

---

### Edge Cases

- **Zero articles available**: When the content directory has no articles (or a search/filter yields zero matches), the home page displays a calm, well-styled empty state inviting the user to clear filters or explore all topics rather than showing a blank area or crashing.
- **Articles without explicit category metadata**: Legacy or newly authored articles that do not declare a category still appear on the home page by falling back deterministically to a default category based on their tags or defaulting to Tutorials.
- **Missing cover image on project cards**: Project case-study cards without a cover image render a cohesive Atelier Digital typographic/mineral fallback cover instead of a broken image icon.
- **Reduced motion preference**: Visitors with reduced motion enabled in their operating system experience instant or minimal opacity transitions without sliding or scaling animations.
- **Long titles or excerpts**: Cards maintain balanced heights and clean alignment even when an article has an unusually long title or excerpt.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST apply the "Atelier Digital" visual design system globally, including its warm dark surface hierarchy, ochre/amber primary accents, sage secondary accents, hairline mineral borders, and three-family typographic scale (serif display headlines, humanistic sans-serif body, monospaced labels).
- **FR-002**: System MUST render the home page with the editorial structure of "Home Editorial & Artículos": fixed translucent header, ambient mineral glow, editorial hero with topic filter bar, categorized article sections, consultancy/services section, periodic dispatch section, and editorial footer.
- **FR-003**: System MUST categorize articles into three editorial sections: `tutoriales` ("Tutoriales Técnicos"), `proyectos` ("Proyectos & Desglose de Arquitectura"), and `opinion` ("Opinión & Reflexión Crítica"), with deterministic fallback for articles lacking explicit category metadata.
- **FR-004**: Users MUST be able to filter the home page article sections interactively using the topic selector pills ("Todos", "Tutoriales", "Desglose de Proyectos", "Ensayos & Opinión") with clear visual and accessible active-state indication.
- **FR-005**: Each article card MUST display category & reading-time metadata, publication date, title, excerpt, primary topic/tags, and navigate to the article's full reading page when activated.
- **FR-006**: Project cards MUST include a visual cover area (with an Atelier Digital fallback when no image is provided) and technology tag chips.
- **FR-007**: System MUST provide a Consultancy & Services section with 3 capability highlights and working links to the site's contact flow.
- **FR-008**: System MUST provide a Periodic Dispatch subscription section with email validation and an accessible confirmation state upon submission.
- **FR-009**: System MUST provide a runnable development seed script (accessible via a simple command) that generates at least 6 realistic, categorized sample articles (2 Tutorials, 2 Projects, 2 Opinion essays) and supports safe re-runs and cleanup without affecting non-seed content.
- **FR-010**: System MUST preserve existing site routes (article detail pages, posts listing, about, contact, legal, privacy, cookies) and maintain full keyboard navigation and WCAG AA color contrast across all interactive elements.

### Key Entities

- **Editorial Article**: A published written piece containing title, slug, publication date, author, excerpt, body content, reading time, tags, optional cover media, optional editorial category (`tutoriales` | `proyectos` | `opinion`), and optional status label (e.g., "En producción", "Código abierto").
- **Topic Filter**: An interactive editorial category filter (`all` | `tutoriales` | `proyectos` | `opinion`) controlling which article sections are visible on the home page.
- **Seed Article Manifest**: A deterministic collection of realistic sample editorial articles generated on demand for local development, clearly identifiable so they can be regenerated or cleaned up safely.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of home page sections defined in the "Home Editorial & Artículos" reference (Header, Editorial Hero & Filters, 3 Categorized Article Grids, Services/Consultancy Block, Periodic Dispatch, Footer) render cleanly across desktop (1280px+), tablet (768px), and mobile (375px) viewports with zero horizontal overflow.
- **SC-002**: Visitors can filter articles by topic and navigate to any article's reading page in 2 clicks or fewer from the home page.
- **SC-003**: Running the development seed command populates the home page with at least 6 categorized articles (2 per section) in under 3 seconds, and re-running it is idempotent with zero duplicate files.
- **SC-004**: All primary text, metadata labels, badges, and interactive controls meet WCAG AA contrast ratios and pass automated accessibility checks with zero critical or serious violations.
- **SC-005**: All existing site navigation links (including About, Contact, and Legal pages) and existing automated test suites continue to pass without regression.

## Assumptions

- The site remains dark-mode first, matching the "Atelier Digital" dark color mode from Stitch.
- The periodic dispatch subscription form in this phase handles client-side validation and immediate confirmation feedback; integrating an external newsletter provider API is out of scope for this iteration.
- Existing article files in the content directory remain valid and render smoothly alongside seeded articles via automatic category fallback.
- Seeded development articles are clearly marked/named so they can be cleanly removed or ignored before production publishing if desired.
