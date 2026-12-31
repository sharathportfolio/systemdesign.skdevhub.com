# Modular V7 verification — 2026-11-26

Environment: Node.js v22.16.0, npm 10.9.2, locally available TypeScript compiler. No package registry access (DNS resolution of registry.npmjs.org failed). This report supersedes the old preview checks for the new implementation.

| Check | Actual result |
|---|---|
| Node test runner on migrated calculator definitions | 54/54 passed |
| Pure capacity model tests | 6/6 passed |
| Content and compatibility checks | 6/6 passed |
| Total dependency-free tests | 66/66 passed |
| Strict TypeScript check of pure calculator registry and planner model | Exit 0 |
| TypeScript/TSX parse check | 133 files, zero syntax diagnostics |
| Original content byte hashes | 168 matched |
| Legacy route identifiers | All 218 present |
| Canonical catalog | 267 unique canonical paths, including home |
| Monolithic runtime | Not included |
| npm install (offline cache attempt) | ENOTCACHED; no @mdx-js/mdx registry response cached |
| npm run typecheck | Blocked by missing Next/React/library declarations; not a full successful typecheck |
| npm run build | Blocked in prebuild content compilation by missing markdown-it dependency |
| Vitest | Blocked: vitest not found |
| Playwright | Blocked: project @playwright/test CLI not installed |
| Browser rendering, persistence, exports, exact visual match, PWA | Not verified for modular source |
| Production accessibility, performance and deployment | Not verified |

Logs are included alongside this report. `source-syntax-check.log` is an AST parse check, not a full typecheck. Original V7 reports are retained separately for historical context and do not verify this migration. The ZIP does not contain dependencies or compiled output.

Run `npm install`, `npm run typecheck`, `npm test`, `npm run build`, `npx playwright install chromium`, then `npm run test:e2e` locally. Do not deploy until the checks pass and the UI has been compared against the V7 preview. The full-typecheck attempt may contain secondary diagnostics caused by unresolved types; it does not establish an error-free application once dependencies are installed.
