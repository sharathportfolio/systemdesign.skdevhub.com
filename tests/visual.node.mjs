import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  defaults,
  metrics,
  sceneInputs,
} from '../src/features/visual-reference/simulations/model.ts';
import {
  normalizeTopic
} from '../src/features/visual-reference/utils/normalize-topic.ts';
const root = 'src/features/visual-reference/topics';
function walk(p) {
  return fs
    .readdirSync(p, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory() ? walk(path.join(p, e.name)) : [path.join(p, e.name)],
    );
}
const topics = walk(root)
  .map(p => JSON.parse(fs.readFileSync(p, 'utf8')))
  .map(normalizeTopic);
const catalog = JSON.parse(
  fs.readFileSync('src/generated/catalog.json', 'utf8'),
);
test('all approved visual topics and scenes retained', () => {
  assert.equal(topics.length, 118);
  assert.equal(
    topics
      .filter((t) => t.routeId.startsWith('concept-'))
      .reduce((a, t) => a + t.scenes.length, 0),
    522,
  );
  assert.equal(
    topics
      .filter((t) => t.routeId.startsWith('ig-'))
      .reduce((a, t) => a + t.scenes.length, 0),
    105,
  );
  for (const t of topics) {
    assert.ok(catalog.some((e) => e.id === t.routeId));
    for (const s of t.scenes) {
      assert.ok(s[2] && s[3] && s[6]);
      assert.ok(Array.isArray(s[5]));
    }
  }
});
const calc = (id, i) => {
  const t = topics.find((t) => t.routeId === id);
  return metrics(
    t,
    t.scenes[i],
    sceneInputs(t, t.scenes[i], defaults(t)),
    [0, 0, 0],
  ).values.map((v) => v[1]);
};
test('Instagram capacity, storage, cache, bandwidth and fanout defaults', () => {
  assert.ok(calc('ig-2', 1).includes('50,000,000'));
  assert.ok(calc('ig-2', 3).includes('28,935.19'));
  assert.ok(calc('ig-3', 1).includes('788.4 PB'));
  assert.ok(calc('ig-4', 3).includes('2.16 TB'));
  assert.ok(calc('ig-5', 1).includes('2.5 TB/s'));
  assert.ok(calc('ig-12', 2).includes('100,000,000'));
});
test('load balancer healthy capacity and failed server model', () => {
  assert.ok(calc('concept-14', 1).includes('6,000'));
  assert.ok(calc('concept-14', 5).includes('4,000'));
});
import {
  conceptGraph,
  graph,
} from '../src/features/visual-reference/diagrams/concept-graph.ts';
import { specialGraph } from '../src/features/visual-reference/diagrams/special-graph.ts';
test('all 681 visual graphs produce finite SVG coordinates', () => {
  for (const t of topics)
    for (const [i, s] of t.scenes.entries()) {
      const m = sceneInputs(t, s, defaults(t));
      const html =
        t.id === 'generic'
          ? conceptGraph(t, s, i, -1, true, 1)
          : specialGraph(t, s, m, 1);
      assert.ok(html.includes('<g'), t.routeId + ':' + i);
      assert.doesNotMatch(html, /NaN|Infinity|undefined/);
      if (t.id === 'generic') {
        const g = graph(t, s, i);
        assert.ok(g.coords.length);
        for (const [a, b] of g.links) {
          assert.ok(g.coords[a] && g.coords[b]);
        }
      }
    }
});
