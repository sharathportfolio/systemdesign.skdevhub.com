# Visual Reference integration (7.2)

The approved expanded Common Concepts and Instagram HTML preview supplied the exact scene descriptions, phases, flow data, configuration examples and takeaways. 86 concepts / 522 scenes plus 26 Instagram chapters / 105 scenes are stored in 112 JSON files under `src/features/visual-reference/topics/`.

The Next.js catch-all route checks `topic-registry.ts` before the shared NotePage. Thus existing canonical and `/reference/<id>/` routes now show the new visual UI. The underlying Markdown files and catalog IDs are not changed. Other sections still use NotePage and their existing components.

- `components/VisualReferencePage.tsx`: combines the visual workspace and chapter links.
- `components/VisualCanvas.tsx`: SVG rendering, component highlighting, pan/zoom, playback.
- `components/SceneTimeline.tsx`, `PlaybackControls.tsx`, `ExplanationPanel.tsx`, `SimulationControls.tsx`: independently maintained UI.
- `diagrams/`: reusable SVG shapes and flow geometry, including explicit Instagram branch diagrams; only trusted bundled scene labels are interpolated and escaped.
- `simulations/model.ts`: pure numerical model and field definitions. These case-study assumptions do not change the generic calculators.
- `hooks/usePlayback.ts`: automatic scene advancement, speed and reduced-motion preference.
- `src/styles/visual-reference.css`: scoped dark/lime styles.

This is a React port of the approved preview, not an embedded iframe or the old monolithic runtime. The SVG drawing functions return controlled SVG markup. The three specialized concepts and Instagram estimate scenes have live numerical controls; other concepts show illustrative flows. The original Markdown is expandable in the explanation panel. Shared notes rendering is retained for unrelated pages.

Browser parity and full app type/build verification are pending due to npm DNS failure. The React implementation uses its own scoped CSS, and the existing adapted shadcn components and editor are retained rather than rewritten. It has button-based zoom, pointer pan, scene playback and fullscreen. The approved preview did not provide live numeric models for all 86 concepts; this version does not invent them. 
