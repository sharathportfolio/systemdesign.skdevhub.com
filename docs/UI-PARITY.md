# V7 visual alignment update (7.1.1)

Source of truth: the approved `SystemCraft_V7_Preview.html` and V7 desktop, notes, editor, planner and mobile screenshots. No new design was requested.

## Changed
- Restored original sidebar logo sizing, labels, icon treatment, separators, footer and nested rows.
- Restored header search field and separate command palette trigger, document tab treatment and typography.
- Restored original home layout, framework steps, concept filters, calculator index and original case-study overview layout.
- Restored note back link, two-row reading controls, heading anchors, code expansion buttons and table scrolling.
- Reordered calculator input, result, formula and shared-assumption panels.
- Rebuilt editor chrome into original top bar, named-file row, compact icon toolbar, dotted React Flow canvas and properties pane. The URL template uses a branched client-to-gateway-to-service topology.
- Reordered planner into shared assumptions, results, connected calculators, saved reports and advanced workload controls.
- Preserved the modular React/TypeScript architecture and all content and formula modules; no workspace.mjs added.

## Verified
- All 66 dependency-free tests passed after the changes; see `ui-parity-core-tests.log`.
- 132 source .ts/.tsx files (excluding declaration files) parsed without syntax errors.
- Content directory compared identical to the previous modular package.

## Not verified
- Exact pixel parity, browser interaction, complete TypeScript typecheck, npm dependency installation and Next.js production build. The environment has no installed project dependencies and registry DNS is unavailable.
- React Flow canvas behavior and rendered nodes may differ from the original SVG editor. This is a visual alignment source update, not a claim of verified pixel equality. Existing limitations in FEATURE-STATUS and BUILD-VERIFICATION still apply.

Run `npm install`, `npm run dev`, `npm run typecheck`, `npm run build`, and `npm run test:e2e` in a network-enabled development environment.
