# V7.3 build verification

Executed in the packaging environment with Node.js v22.16.0.

- `npm run test:core`: **114 passed, 0 failed**, including previous tests, note hashes, routes, 681 shared visual graph definitions, all 96 calculator scenes, chart models for all 24 calculators, and seven framework estimates. See `core-test-v7.3.log`.
- TypeScript syntax parsing: passed (see `syntax-v7.3.log`). Syntax parsing does not establish application type correctness.
- Strict standalone typecheck: `tsc --noEmit --strict --skipLibCheck --target es2022 --module nodenext --moduleResolution nodenext --allowImportingTsExtensions src/features/calculators/visualization/chart-model.ts src/features/framework/simulations/estimates.ts` passed.
- `npm ping --fetch-retries=0`: blocked by DNS resolution (`EAI_AGAIN registry.npmjs.org`).
- `npm run build`: attempted; prebuild failed with `ERR_MODULE_NOT_FOUND` because markdown-it and other npm dependencies were not installed (see `build-attempt-v7.3.log`).
- Full application typecheck, Vitest, production React browser rendering, actual offline support, deployment and pixel-level visual parity: **not verified**. The included Playwright specs are intended for execution against a successful static build.

The previously approved standalone HTML preview was a functional prototype; this source integrates the approved scene definitions and shared design components in React. It is not a browser-verified replica. All V7.2 limitations not specifically addressed in this update remain applicable. No new dependencies introduced by V7.3.

Run locally: `npm install`, `npm run test:core`, `npm run typecheck`, `npm test`, `npm run build`, `npx playwright install chromium`, `npm run test:e2e`.
