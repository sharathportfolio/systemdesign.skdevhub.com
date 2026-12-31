import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  frameworkDefaults,
  frameworkEstimate,
  frameworkFields,
} from '../src/features/framework/simulations/estimates.ts';
import { visualModel } from '../src/features/calculators/visualization/chart-model.ts';
import { calcs } from '../src/features/calculators/calculator-registry.ts';
import {
  defaultsFor,
  evaluate,
} from '../src/features/calculators/shared/formula-utils.ts';
import { normalizeTopic } from '../src/features/visual-reference/utils/normalize-topic.ts';
const frameworkDir = 'src/features/visual-reference/topics/framework';
const steps = fs.readdirSync(frameworkDir)
  .map(p =>
    JSON.parse(
      fs.readFileSync(frameworkDir + '/' + p, 'utf8')
    )
  )
  .map(normalizeTopic);
test('six framework steps and 53 approved scenes', () => {
  assert.equal(steps.length, 6);
  assert.equal(
    steps.reduce((n, t) => n + t.scenes.length, 0),
    53,
  );
  for (const t of steps) {
    assert.ok(fs.existsSync('docs/framework-blueprint/' + t.routeId + '.md'));
    for (const s of t.scenes) assert.ok(s[0] && s[2] && s[3] && s[6]);
  }
});
const expected = {
  availability: '52.56 min',
  throughput: '5,787.04',
  ratio: '4:1',
  storage: '2.19 TB',
  cache: '12 GB',
  bandwidth: '4 Gbps',
  servers: '18',
};
for (const [kind, value] of Object.entries(expected))
  test('framework ' + kind + ' default and invalid input', () => {
    const a = frameworkEstimate(kind, frameworkDefaults);
    assert.ok(
      a.values.some((x) => x[1] === value),
      JSON.stringify(a),
    );
    const bad = { ...frameworkDefaults, [frameworkFields(kind)[0][0]]: NaN };
    assert.equal(frameworkEstimate(kind, bad).values[0][0], 'Invalid input');
  });
test('framework live throughput change', () => {
  const a = frameworkEstimate('throughput', {
    ...frameworkDefaults,
    users: 2000000,
  });
  assert.equal(a.values[0][1], '200,000,000');
});
test('24 calculator visual scene definitions with 96 scenes', () => {
  const dir = 'src/features/calculators/visualization/scenes';
  const specs = fs
    .readdirSync(dir)
    .map((f) => JSON.parse(fs.readFileSync(dir + '/' + f, 'utf8')));
  assert.equal(specs.length, 24);
  assert.equal(
    specs.reduce((n, s) => n + s.slice(0, 4).length, 0),
    96,
  );
  for (const s of specs) {
    assert.equal(s.length, 6);
    assert.equal(s[4].split('|').length, 3);
  }
});
for (const [id, d] of calcs.entries())
  test(
    'calculator ' + id + ' chart matches valid inputs and finite values',
    () => {
      const inputs = defaultsFor(d);
      assert.ok(evaluate(d, inputs));
      const m = visualModel(id, inputs);
      assert.ok(m.entries.length >= 2);
      for (const [label, n] of m.entries) {
        assert.ok(label);
        assert.ok(Number.isFinite(n) && n >= 0, `${label}: ${n}`);
        assert.ok(m.format(n));
      }
    },
  );
test('throughput chart updates on user activity input', () => {
  const d = defaultsFor(calcs[0]);
  const m = visualModel(0, {
    ...d,
    mode: 'Daily operations',
    readDaily: 86400,
    writeDaily: 0,
    readBatch: 1,
    writeBatch: 1,
    peak: 3,
  });
  assert.equal(m.entries[0][1], 1);
  assert.equal(m.entries[3][1], 3);
});
