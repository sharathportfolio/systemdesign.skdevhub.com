# Build and verification report

## Executed here

- Inspected the approved V7 HTML and source `InstagramNewsfeed.md`.
- Extracted the 24 calculation functions into the shared ES module used by the browser workspace.
- `node --check` on the workspace and calculation modules, and build helper scripts: passed.
- `node --test tests/core.node.mjs`: **54 passed, 0 failed** (24 default outputs, 24 invalid-input groups, 6 additional boundary/Instagram checks).
- Chromium/Python Playwright in-page smoke check: **16 check groups passed**, including every calculator, concept, retained Instagram page, additional case and technology page, URL Shortener note pages, live throughput input, planner, editing the diagram name, diagram bridge application, Instagram roadmap content, TXT route and responsive home/calculator at 1440/768/390 px. No JavaScript runtime errors detected in that run. See `browser-smoke.log`.
- Static content catalog: 218 route entries including home and custom examples; 26 Instagram technical note files, 86 concepts, 24 technology notes, 16 added case notes, 8 URL notes and 6 framework files. Original chapter 26 (interview revision) and 27 (Golden Rules) are omitted as requested. Technical chapter content is preserved.

## Blocked / not executed

- `curl` could not resolve `registry.npmjs.org`. `npm install --offline` failed `ENOTCACHED` for `@mdx-js/mdx`. No dependency cache was available. Therefore npm-backed TypeScript checks, Vitest, Next.js static production build, React Flow/Mermaid/Recharts/Shiki integration execution and actual installable PWA behavior were not verified. No `out/`, `node_modules`, or generated lockfile is represented as completed.
- Browser URL navigation was blocked (`ERR_BLOCKED_BY_ADMINISTRATOR`); smoke tests used an in-page document with the actual module bodies concatenated and history writes disabled. Direct static route loads, heading deep links after reload, localStorage persistence across reload, production browser tests, offline behavior, and cloud deployment were not verified.
- Basic accessibility markup and reduced-motion styles are implemented. No complete keyboard/a11y audit or performance benchmark was run. Static metadata and route generation are provided; not checked on a built site.

## Local verification sequence

```bash
npm install
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

The source has an intentionally retained hybrid DOM/React architecture to preserve the approved V7 interface. Confirm the React integrations after installing dependencies. Verify the actual static output and use a secure origin for service worker testing. Do not deploy as production-verified until these checks succeed.
