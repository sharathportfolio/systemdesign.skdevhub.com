# SystemCraft V7.3 — Complete Visual Reference Edition

**Latest integration:** all 86 concepts (522 scenes), 26 Instagram chapters (105 scenes), six Design Framework steps (54 scenes), and 24 universal calculators (96 scenes), totaling 777 scenes. Full consolidated modular React project with GitHub Pages deployment. See [Framework and Calculator Lab](docs/FRAMEWORK-CALCULATOR-VISUALS.md). See [Visual Reference](docs/VISUAL-REFERENCE.md), [GitHub Pages guide](docs/GITHUB-PAGES.md), and [latest verification](docs/BUILD-VERIFICATION-LATEST.md). Earlier notes below describe the original modular base.

# V7 visual alignment update

This version retains the modular React source and aligns the UI with the approved V7 HTML and screenshots. See `docs/UI-PARITY.md` for changes and verification boundaries.

# SystemCraft V7 Modular (7.1.0)

Feature-based React + TypeScript migration of the approved V7 project. The original V7 content and design tokens are retained. The previous monolithic `public/workspace.mjs` browser application is **not** included or loaded. This package is a source migration candidate, not a production-certified release: npm dependencies were unavailable in the build environment and the Next.js build/browser verification could not complete.

## Getting started

Requires Node.js 22 or later and access to the npm registry.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The content index is regenerated before development and build. Use `npm run build` then `npm start` for the static export (`out/`). Set `NEXT_PUBLIC_SITE_URL` to the deployed HTTPS URL for sitemap generation. No backend, account system, external database or paid API is required.

## Checks

```bash
npm run test:core       # dependency-free Node 22 TypeScript stripping tests
npm run typecheck       # full TypeScript check after npm install
npm test                # Vitest
npm run build
npx playwright install chromium
npm run test:e2e        # Playwright desktop/mobile specs against out/
```

The dependency-free test suite intentionally includes content hashes from the original project. If you intentionally edit existing notes later, the original-preservation test will fail; update the baseline only when you intend to accept the content change. See `docs/BUILD-VERIFICATION.md` for actual executed results.

## Source map

```text
src/
  app/                     Next.js App Router and shared layout
    (workspace)/            Homepage and content-driven static catch-all route
  components/
    ui/                    shadcn-derived Radix/CVA primitives
    layout/                AppShell (layout composition only)
    common/                Headings, cards and tables
    diagrams/              Mermaid rendering
  features/
    home/                  Approved homepage sections
    navigation/            Generated catalog navigation
    search/                Fuse search and command dialog
    document-tabs/         Document tabs
    recently-viewed/       Recently viewed references
    notes/                 Shared documentation renderer
    framework/             Framework index and seven numerical examples
    concepts/              Concept/category indexes
    calculators/           24 universal TS formula modules and shared visual calculator UI
      shared/              Layout, inputs, results and formula helpers
    capacity-planner/      Planner UI and independently testable model
    architecture-editor/   React Flow editor, nodes, templates, export/import
    architecture-reference/  Request simulation and reference diagrams
    system-designs/        Case study indexes
    technologies/          Technology indexes
    patterns/              Design patterns
    anti-patterns/         Anti-patterns
    decision-guide/        Decision guide
    infrastructure/        AWS references
    comparisons/           Comparison views
    quick-reference/       Formulas, glossary, troubleshooting, cheat sheets
    use-cases/             Reference use cases
    custom-notes/          Additional notes
    reference/             Shared reference index and small page dispatcher
  stores/                  Zustand workspace state (tabs, sidebar, shared inputs)
  services/                Client-side export and legacy preference migration
  lib/content/             Catalog lookup, route helpers
  styles/                  Approved CSS split by feature/design layer
  generated/               Compiled note and catalog data
content/                   Meaningful Markdown / MDX / TXT names
public/                    Icons and PWA manifest only; no app runtime
scripts/                   Content compiler, static server, offline generator
tests/                     Core tests and Vitest tests
e2e/                       Playwright specs
docs/                      Migration, scope and verification records
```

## Content

All 168 previous note files are preserved byte-for-byte, including 26 Instagram technical pages, 86 concepts, six framework steps, eight URL Shortener pages, 16 other case study documents, 24 technology notes and two custom samples. Additional pattern, anti-pattern and AWS reference pages were derived from the original project data. `content/catalog.json` contains stable original identifiers, display titles, new canonical paths and parent groups. The compiler discovers new MD/MDX/TXT files automatically. Add a `content/catalog.json` entry if you need a specific parent/category or canonical path. MDX is evaluated at build time: only place trusted, repository-owned MDX in this directory. No online upload is executed as code.

Examples:

- `/framework/requirement-gathering/`
- `/concepts/fundamentals/latency/`
- `/calculators/throughput/`
- `/system-designs/instagram-newsfeed/capacity-estimation/`
- `/architecture/editor/`
- `/capacity-planner/`
- `/reference/ig-2/` (legacy alias)

Exact current routes are in `src/generated/catalog.json`. All 218 legacy identifiers are represented; alias pages are exported from the same React router and set a canonical path rather than redirecting on a server.

## Calculators

Each calculator has a `*.formula.ts`, its own named `*Calculator.tsx`, and an `index.ts`. Shared formula helpers, validation, reusable UI and output formatting are in `features/calculators/shared/`. Registry imports are used by the calculator router and tests. The original formulas and defaults were migrated rather than replaced. The advanced planner uses a separate pure model; transfers to compatible calculators are explicit, not universally synchronized. Unit assumptions and workload caveats appear in the UI.

## Editor and local data

The single editor uses React Flow with local named diagrams, editable nodes and connectors, resizing, snap grid, grouping, and basic export/import. Local browser storage is origin-specific. Export previous diagrams before moving to another host. The new editor can import the previous numeric-ID V7 diagram format and attempts to import the previous single local draft. The new file format is a React Flow JSON model. Some complex shapes, cloud glyphs, drag/drop positioning, grouping/history and image export behavior remain simplified and need browser testing. Do not rely on this as a fully equivalent replacement for Eraser.

## Deployment

`amplify.yml` builds static output using Node 22. Connect your Git repository to Amplify, configure the app root and set `NEXT_PUBLIC_SITE_URL` if desired. `customHttp.yml` configures basic headers. The service worker is generated from `out/` after a successful build. Offline installation and update behavior have not been verified; test on HTTPS or localhost before release. Commit the generated `package-lock.json` after a successful install and change the Amplify install command to `npm ci` for reproducible builds.

## Release status

See `docs/BUILD-VERIFICATION.md` and `docs/FEATURE-STATUS.md` before deploying. The dependency-free checks pass, but React runtime, full typecheck, Next.js build, PWA, Playwright, visual parity and accessibility/performance audits are not verified in this environment. The UI is reconstructed using the approved CSS, layout and homepage copy; exact pixel parity is not claimed. The previous V7 limitations (long-form depth, vendor icon assets, and full production audits) are not all resolved. This is not a complete implementation of every file in the earlier proposed exhaustive tree; closely related pieces are grouped where useful, and shared renderers avoid duplication.
