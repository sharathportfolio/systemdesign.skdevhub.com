# V7.3 — Framework and Visual Calculator Lab

The complete V7.2 project is the base. Existing routes, formula modules, Markdown files, original Instagram notes and visual scenes are retained. The two new features replace the former Framework step page layout and calculator detail layout. They reuse the same scene timeline, playback hook and visual design language.

## Design Framework

- Six existing step routes, 54 visual scenes, seven editable estimates.
- Scene data: `src/features/visual-reference/topics/framework/*.json`.
- Numerical models: `src/features/framework/simulations/estimates.ts`.
- Branch topology: `src/features/visual-reference/diagrams/framework-graphs.ts`.
- Index: `src/features/framework/FrameworkPage.tsx`.
- Selected source excerpts: `docs/framework-blueprint/step-0.md` through `step-5.md`, derived from the uploaded SystemDesignBlueprint.md. The compiler appends these to the original framework notes and search content. Existing Markdown files are unchanged. Interview tips, interview framing and Golden Rules are excluded. The last two blueprint phases are grouped under the sixth route.
- Framework calculations are illustrative examples, not a benchmark. The cache example adds editable 20% overhead as a preview assumption. Related calculator links navigate to the corresponding universal calculator; they do not transfer values.

## Visual Calculator Lab

- All 24 existing calculators, four scenes each (96 scenes).
- Per-calculator scenes: `src/features/calculators/visualization/scenes/*.json`.
- Chart model: `src/features/calculators/visualization/chart-model.ts`.
- Shared UI: `src/features/calculators/visualization/components/`.
- Integration: `src/features/calculators/shared/CalculatorLayout.tsx` and `CalculatorResultPanel.tsx`.
- The existing formula modules remain unchanged; chart projections derive from the same input values. Charts represent simplified estimates, and not measured infrastructure metrics. Invalid inputs hide the calculator result/diagram. Existing saved inputs, shared planner application and CSV/MD/JSON exports are retained.
- Styles: `src/styles/calculator-visualization.css`.

## Scope

86 concepts / 522 scenes + 26 Instagram chapters / 105 scenes + six framework steps / 54 scenes + 24 calculators / 96 scenes = 142 visual references and 777 scenes. The advanced capacity planner, architecture editor and other system design notes retain their previous UI. This is the consolidated full project, not a patch.

Static hosting configuration, local persistence and PWA configuration carry forward from V7.2. Browser rendering, exact visual parity with the approved HTML prototype, full dependency-backed typechecking, PWA offline behavior and deployment still need verification after installing npm dependencies.
