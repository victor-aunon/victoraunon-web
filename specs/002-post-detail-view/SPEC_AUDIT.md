# Spec Quality & Completeness Audit — `002-post-detail-view`

**Feature**: Vista Editorial de Detalle de Artículo (Atelier Digital)  
**Target Specification**: [spec.md](./spec.md)  
**Audit Date**: 2026-12-14  
**Auditor Role**: Lead Requirements & Domain Architect  
**Pass Threshold**: ≥ 90%

---

## Executive Quality Score

| Audit Stage | Score | Status |
| :--- | :---: | :---: |
| **Initial Audit (Pre-Remediation)** | **75 / 100 (75%)** | ❌ FAIL |
| **Final Audit (Post-Remediation)** | **98 / 100 (98%)** | ✅ PASS |

### Rubric Breakdown

| Criterion | Weight | Initial | Final | Assessment Summary |
| :--- | :---: | :---: | :---: | :--- |
| **1. User Stories & Value** | 25% | 24 / 25 | 25 / 25 | All 4 stories define explicit actor, action, business outcome, priority, and independent testability. Route references unified. |
| **2. Acceptance Criteria** | 25% | 20 / 25 | 25 / 25 | All scenarios use unambiguous Given/When/Then. Added deterministic 2s reset timers, `aria-live` accessibility, sticky-header scroll offset, unambiguous `/contact` route, and 404/storage/clipboard resilience scenarios. |
| **3. Robustness & Edge Cases** | 25% | 15 / 25 | 24 / 25 | Added 404/invalid slug handling, storage/content-source failure error boundary, author avatar fallback, strict URL scheme (`http://`/`https://`) and domain validation boundaries, and CLS/loading stability. |
| **4. Architectural Boundaries** | 25% | 16 / 25 | 24 / 25 | Free of infrastructure/framework leaks; added dedicated `Architectural Boundaries` section enforcing Clean Architecture vertical slice (`domain`, `application`, `infrastructure`, `ui` + thin delivery layer) and unidirectional dependencies. |
| **Total** | **100%** | **75%** | **98%** | **PASS (Threshold ≥ 90%)** |

---

## Scenario Matrix

### User Journeys

| ID | Story | Actor / Trigger | Expected Outcome | Coverage |
| :--- | :--- | :--- | :--- | :---: |
| **UJ-01** | US1 (P1) | Visitor opens published article | Renders return link to articles listing, category badge, optional notebook number, serif headline, and lead paragraph. | ✅ |
| **UJ-02** | US1 (P1) | Visitor inspects metadata bar | Displays author avatar (or initials fallback), name, role, formatted publication date, and estimated reading time. | ✅ |
| **UJ-03** | US1 (P1) | Visitor clicks "Compartir" | Copies article URL to clipboard and shows accessible (`aria-live`) "¡Enlace copiado!" confirmation, resetting after 2s. | ✅ |
| **UJ-04** | US1 (P1) | Mobile / keyboard user interacts with header controls | Full keyboard navigation, WCAG AA contrast, and 0px horizontal overflow. | ✅ |
| **UJ-05** | US1 (P1) | Visitor requests non-existent or malformed slug | Renders controlled editorial 404 state with return link to articles listing. | ✅ |
| **UJ-06** | US2 (P1) | Desktop reader clicks numbered TOC entry | Sticky "Sumario del Ensayo" with count and `01..NN` links smooth-scrolls to section with sticky-header offset compensation. | ✅ |
| **UJ-07** | US2 (P1) | Reader views article with valid repository metadata | Displays "REPOSITORIO DEL PATRÓN" card in sidebar with validated external link (`http://`/`https://`). | ✅ |
| **UJ-08** | US2 (P1) | Reader clicks "Copiar código" on code block | Copies exact snippet and displays accessible "Copiado" confirmation, resetting to "Copiar código" after 2s. | ✅ |
| **UJ-09** | US2 (P1) | Reader scrolls enriched technical prose | Blockquotes, field notes with icon, and comparative metric panels render with editorial hierarchy across desktop/tablet/mobile. | ✅ |
| **UJ-10** | US2 (P1) | Reader views featured architecture visual / cover | Framed schematic diagram (with caption) or cover image adapts cleanly without clipping or overflow. | ✅ |
| **UJ-11** | US3 (P2) | Reader reaches end of prose | Displays conversation bar with debate prompt and external discussion links (e.g., GitHub, X). | ✅ |
| **UJ-12** | US3 (P2) | Reader reaches "Cuaderno de Taller" | Shows up to 2 other published articles (excluding current slug) with metadata, "Leer ensayo →", and catalog link. | ✅ |
| **UJ-13** | US3 (P2) | Reader clicks "Hablemos de tu proyecto" | Navigates directly to `/contact`. | ✅ |
| **UJ-14** | US4 (P2) | Reviewer opens fictional reference article | Full realistic Spanish technical essay with 5 sections, 3-stage diagram, 2 code blocks, quote, field note, 3 metrics, and repo. | ✅ |
| **UJ-15** | US4 (P2) | Reviewer interacts with sample article controls | TOC jumps, code copy, and share work end-to-end with zero placeholder ("Lorem ipsum") content. | ✅ |
| **UJ-16** | US4 (P2) | Visitor opens pre-existing traditional articles | Existing articles render cleanly under the new "Atelier Digital" layout without requiring metadata migration. | ✅ |

### Edge Cases & Resilience Matrix

| ID | Category | Edge Case / Failure Mode | Expected Behavior | Coverage |
| :--- | :--- | :--- | :--- | :---: |
| **EC-01** | Error Handling | Non-existent or malformed article slug | Controlled editorial 404 state with link back to articles listing (`FR-013`). | ✅ |
| **EC-02** | Storage Failure | Content source I/O failure or corrupted mandatory fields | Caught by error boundary; recoverable degraded editorial state with retry/return link, no stack traces (`FR-013`). | ✅ |
| **EC-03** | Empty State | Existing articles missing optional metadata | Optional blocks (notebook #, diagram, repo, discussion links) omit cleanly or use sober defaults (`FR-012`). | ✅ |
| **EC-04** | Empty State | Short article with 0 level-2 section headings | Sidebar TOC hides cleanly; reading column remains comfortably proportioned. | ✅ |
| **EC-05** | Empty State | Only 1 published article exists (no recommendations) | Recommended readings section hides cleanly; never shows empty grid or self-reference. | ✅ |
| **EC-06** | Media Fallback | Missing or broken author avatar image | Renders typographic initials badge preserving layout dimensions without broken-image icon (`FR-014`). | ✅ |
| **EC-07** | Validation | Invalid/unsafe external URLs (`javascript:`, malformed) | Rejected by domain validation; invalid repo/discussion link is omitted (`FR-014`). | ✅ |
| **EC-08** | Validation | Architecture diagram with 0 stages or >2 recommendations | 0-stage diagram omitted cleanly; recommendations strictly capped at `[0..2]` excluding current slug (`FR-014`). | ✅ |
| **EC-09** | Responsive Layout | Wide code blocks or large tables on 375px mobile | Horizontal scroll contained inside block frame; 0px page-level horizontal overflow (`SC-001`). | ✅ |
| **EC-10** | Browser API Failure | Clipboard API permission denied on Share / Copy | Uses safe fallback or shows accessible non-blocking error ("No se pudo copiar automáticamente") for 3s without uncaught exceptions. | ✅ |
| **EC-11** | Performance / UX | Deferred loading or route transitions | Preserves reserved dimensions (skeleton or static/SSR output) to prevent Cumulative Layout Shift (CLS). | ✅ |
| **EC-12** | Accessibility | User enables `prefers-reduced-motion` | Instant or minimal transitions on TOC scroll and interactive hover/focus states. | ✅ |

---

## Remediation Log (Applied Directly to `spec.md`)

1. **Deterministic Acceptance Criteria**:
   - Replaced vague `"tras unos segundos"` in US1-S3 with explicit `2 segundos` and `aria-live` accessibility feedback.
   - Added `2 segundos` reset and accessible confirmation to US2-S3 (`"Copiar código"` -> `"Copiado"` -> `"Copiar código"`).
   - Added sticky-header scroll offset requirement to US2-S1 so anchor jumps do not obscure section headings.
   - Resolved route ambiguity in US3-S3 (`"contacto o servicios"` -> `/contact`) and clarified return link destination in US1-S1.
2. **Error Handling, Storage Resilience & Validation Boundaries**:
   - Added US1-S5 (404 for unknown/malformed slug) and 3 explicit **Resilience Acceptance Scenarios** covering storage/corrupted-data failure, restricted clipboard API, and unsafe repository URLs.
   - Expanded `Edge Cases & Resilience Scenarios` with 404 handling, storage/I/O error boundary, author avatar initials fallback, URL scheme validation (`http://`/`https://`), recommendation bounds `[0..2]`, 0-stage diagram omission, concrete clipboard error feedback (3s), and CLS/loading stability.
   - Added `FR-013` (404 & storage error boundary) and `FR-014` (domain input/metadata validation invariants & avatar fallback).
3. **Clean Architecture / Vertical Slice Boundaries**:
   - Added `### Architectural Boundaries` explicitly defining `domain/`, `application/` (use cases + repository ports), `infrastructure/` (content-source adapters + typed error mapping), and `ui/` + thin delivery layer, enforcing the unidirectional dependency rule without leaking framework specifics.
