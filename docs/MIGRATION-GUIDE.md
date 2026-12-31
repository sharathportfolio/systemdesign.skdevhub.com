# Migration guide

| Previous | Modular equivalent |
|---|---|
| `public/workspace.mjs` | `src/features/*` and `src/components/layout/AppShell.tsx` |
| `lib/calculators.mjs` | `src/features/calculators/*/*.formula.ts` and registry |
| `public/calculators.mjs` | Not needed; Next.js bundles TypeScript feature modules |
| `lib/bridge.ts` | Not needed; React Flow and React state are direct |
| `app/approved.css` | `src/styles/{base,sidebar,workspaces,editor,react-adaptations}.css` |
| `content/concepts/concept-0.md` | `content/concepts/fundamentals/latency.md` |
| Numbered note files | Human-readable filenames; original IDs retained in catalog |
| `reference/[slug]` | Compatibility alias in static content route |
| Old local draft | New local named-file model; legacy import adapter included |

## Editing

- For homepage, edit `features/home/HomePage.tsx`.
- For sidebar, edit `features/navigation/AppSidebar.tsx`; children come from content metadata.
- For reader, edit `features/notes/NotePage.tsx`.
- For throughput, edit `features/calculators/throughput/throughput.formula.ts`; its named component renders shared inputs/results. Test with `npm run test:core`.
- For editor, use `features/architecture-editor/components/EditorCanvas.tsx`, `nodes/ArchitectureNode.tsx`, `templates/templates.ts`, `utils/exports.ts` and main editor state.
- For planner, edit `features/capacity-planner/model.ts` and `CapacityPlanner.tsx`.

The project uses a static catalog-driven routing design rather than maintaining a separate near-identical Next.js route file for each note. Add new notes under content and regenerate the index. For local data, export files/reports from the old version before switching origins; localStorage does not transfer between different origins. Migration of old calculator preferences and a single previous diagram is implemented but unverified.
