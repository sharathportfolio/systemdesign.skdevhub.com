# V7 scope and verification status

Status labels: **Retained** = available in the approved DOM workspace; **Added** = source implementation in this package; **Partial** = simplified or limited scope; **Pending verification** = source/configuration supplied, cannot confirm production behavior until dependencies are installed.

| # | Requested improvement | Package status |
|---:|---|---|
| 1 | Improved homepage | Retained approved V7 |
| 2 | Enhanced documentation layout | Retained |
| 3 | Full-text global search with filters | Retained + added generated note search and Fuse fallback (React dependency unverified) |
| 4 | Multiple document tabs | Retained |
| 5 | Recently viewed | Retained |
| 6 | Heading deep links | Retained; reload not verified |
| 7 | Print-friendly notes | Retained |
| 8 | Named architecture files | Retained; local reload not verified |
| 9 | Resizable architecture components | Retained, React Flow alternative added |
| 10 | Snap to grid and alignment guides | Retained |
| 11 | Multi-select and group / ungroup | Retained |
| 12 | Container boundaries | Retained |
| 13 | Straight, curved, elbow connectors | Retained |
| 14 | AWS/GCP/Azure icons | Partial: basic labeled cloud glyphs, not complete vendor icon libraries |
| 15 | PNG export | Retained |
| 16 | JSON import and restore | Retained |
| 17 | Fullscreen canvas | Retained |
| 18 | Editor keyboard shortcuts | Retained |
| 19 | Automatic local saving | Retained; persistence across reload not verified |
| 20 | Reusable architecture templates | Retained |
| 21 | Enhanced unified capacity workspace | Retained |
| 22 | Shared assumptions | Partial: explicit applicable calculator transfers, not continuously linked all 24 |
| 23 | Custom date/time periods | Retained date range (day resolution) |
| 24 | Peak-hour distribution | Retained simplified two-period model |
| 25 | Detailed read/write activities | Retained base + likes/comments/follows model |
| 26 | Storage growth and retention | Retained simplified compound ingestion model |
| 27 | Hardware configuration profiles | Retained profile fields; tested throughput input determines server count |
| 28 | Multi-region estimation | Retained equal-load model; not regional failure or unequal-load simulation |
| 29 | Step-by-step formulas | Retained with formula and inputs, depth varies by calculator |
| 30 | Decimal/binary unit selection | Retained where applicable; unit conversion calculator |
| 31 | Named reports | Retained; persistence not verified |
| 32 | Markdown/CSV/JSON/printable reports | Retained |
| 33 | Calculator validation | Shared tested validation; planner validation added |
| 34 | Expand all 86+ concepts | 86 retained concepts with supplements; not exhaustive textbooks |
| 35 | Patterns library | Expanded V7 reference retained |
| 36 | Anti-patterns library | Expanded V7 reference retained |
| 37 | Technology references | 24 notes expanded; selected concrete configurations, others overview guidance |
| 38 | Dedicated AWS reference | Retained service families and official links; not a complete service encyclopedia |
| 39 | Expand all 18 systems | 16 additional case files expanded with workload, storage, flows, schema, cost and failure examples; 8 URL pages expanded; source Instagram technical sections retained. Other systems remain shorter than original Instagram file |
| 40 | Technology comparison workspace | Retained reference tables |
| 41 | Architecture comparison workspace | Retained reference tables |
| 42 | Practical configuration examples | Retained selected vendor-specific examples and added case flow/schema examples |
| 43 | Troubleshooting reference | Retained |
| 44 | Documentation and source links | Retained and added selected official references |
| 45 | PWA offline | Added static build service worker and manifest; production/offline unverified |
| 46 | Responsive verification | In-page smoke at 1440/768/390 px passed for homepage and calculator |
| 47 | Keyboard/accessibility audit | Basic labels, focus and skip link; full audit pending |
| 48 | Performance optimization | Static export, dynamic React Flow and code/diagram imports; measurements pending |
| 49 | SEO and metadata | Next static reference routes and metadata supplied; production build unverified |
| 50 | Calculator unit tests | 54 dependency-free tests passed; Vitest suite supplied but unrun |
| 51 | Playwright E2E | In-page Python smoke passed; production Playwright spec supplied but unrun |
| 52 | AWS Amplify configuration | Static build config supplied; deployment unverified |

## Preserved constraints

Fixed dark appearance, no theme switching. No authentication or backend database. No collaboration, AI generation or paid API. No quiz/interview/revision/Golden Rules pages or search entries. Content is a personal technical reference. No production ZIP build artifacts are claimed; this ZIP includes source and a standalone fallback.

## Library integrations

Next.js/TypeScript, Tailwind, adapted shadcn/Radix Sidebar and Button/Dialog, Framer Motion, React Flow, Mermaid, Recharts, Fuse and Shiki are wired in source. The default V7 editor, navigation and calculators are the retained DOM runtime. The integration is intentionally hybrid, not a full React rewrite or wholesale replacement of the approved design. KaTeX and Zustand are declared as optional future integration dependencies, not used by the retained workspace. The current native formula and state implementations remain in place. Official cloud icon libraries are not included. The user can remove unused dependencies if desired.
