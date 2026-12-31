# Modular migration scope

Implemented source does not mean browser-tested. This table describes the source actually supplied, not a promise that every V7 feature passed verification.

| Requirement | Status |
|---|---|
| Remove workspace.mjs | Complete; no legacy runtime, no HTML fallback loaded in the React app |
| React/TypeScript features | Implemented separate React feature pages, shared components and pure modules |
| Proposed architecture | Feature-oriented subset implemented; closely related files grouped, content pages use shared renderers and a static catch-all route |
| Actual shadcn | Includes shadcn-derived Button, Input, Card, Sidebar and Radix Dialog/Collapsible primitives adapted from previous source. Upstream registry version not verified. Not every previously proposed shadcn component is needed or included. |
| 24 calculators | Separate TS definitions and components, shared validation and rendering; 54 core checks passed |
| React Flow | Single canvas implementation; browser verification pending |
| Content | 168 source files byte-identical; meaningful filenames; 211 total note entries including extra pattern/AWS pages |
| Navigation | Content-derived child menus and search index; top-level workspace categories explicitly configured |
| Zustand | Shared workspace preferences, tabs, calculator inputs and shared assumptions; feature-local editor/planner state remains local |
| Compatibility | 218 original route identifiers present and static alias routes generated from catalog; actual static export not built |
| V7 design | Approved CSS layers, palette, homepage copy/layout preserved; reconstructed React layout requires visual comparison |
| Production requirements | Manifest, service-worker generator, metadata, tests, Amplify configuration supplied; build and browser checks blocked |

## Detailed scope and known differences

- Homepage, nested navigation, responsive drawer, icon rail, resize handle, command palette, full-text Fuse search, breadcrumb navigation, document tabs, recent pages, focus reading, font-size controls, heading anchors, reading progress, print and split/fullscreen reading are implemented in source. Exact visual equivalence, keyboard accessibility and mobile behavior are unverified. Code blocks are rendered from trusted compiled notes; advanced Shiki highlighting/line numbers and individual expandable code controls are not fully reimplemented.
- Architecture editor uses React Flow for nodes, selection, edges, resize, snap, zoom/pan, files, local saving, undo/redo, grouping, alignment action, templates and import/export. Basic cloud glyphs, not vendor icon libraries. Alignment guides, shape-specific fidelity, exact drop position, export of grouped shapes, comprehensive undo coverage and complete editor shortcuts remain partial. SVG/PNG exports are schematic rather than pixel-identical screenshots. Local file persistence and import/export need E2E verification.
- All calculator defaults, validation and results were migrated and core tested. Planner includes workload inputs, day-resolution dates, peak-hours model, growth and retention, equal region estimates, hardware inputs, scenario chart, shared input transfers, named reports and exports. It does not continuously synchronize every calculator; unit selection in planner and converter does not convert every old formula. Date ranges are day-level. More thorough formula substitutions/charts per individual calculator remain incomplete.
- Original technical notes and all 18 case studies are retained. Existing short case-study and technology notes have not all been expanded to Instagram-level detail. Additional pattern/AWS records were migrated from existing data. Comparison, decisions, glossary, troubleshooting and cheat-sheet pages are basic reference views, not a full multi-item comparison application.
- PWA/SEO/configuration supplied, but dependency installation, production static build, offline installation, browser runtime, full typecheck, accessibility and performance audit are not verified. No lockfile could be generated without dependency resolution.
- Interview pages, Golden Rules, quizzes, theme switch, authentication service, hosted database, collaboration, AI generation and paid APIs were not added. Authentication/authorization as a system design topic is retained where it exists in notes.

The remaining limitations are not marked complete. See BUILD-VERIFICATION.md for exact test results.
