import { useState } from 'react';
import type { VisualTopic, Scene, Inputs } from '../visual-reference.types';
import { simulationFields, fmt } from '../simulations/model';
import { graph } from '../diagrams/concept-graph';
export default function SimulationControls({
  topic,
  scene,
  index,
  inputs,
  setInputs,
  highlight,
  setHighlight,
  animate,
  setAnimate,
  reset,
  foot,
}: {
  topic: VisualTopic;
  scene: Scene;
  index: number;
  inputs: Inputs;
  setInputs: (x: Inputs) => void;
  highlight: number;
  setHighlight: (x: number) => void;
  animate: boolean;
  setAnimate: (x: boolean) => void;
  reset: () => void;
  foot: string;
}) {
  const [error, setError] = useState('');
  const framework = topic.routeId.startsWith('step-');
  const fields = simulationFields(topic, scene),
    generic = topic.id === 'generic';
  const coords = generic ? graph(topic, scene, index).coords : [];
  const groups = [...new Set(coords.map((n) => n.g))];
  return (
    <section className="vr-panel vr-lab">
      <div className="vr-labhead">
        <div>
          <small>INTERACTIVE SANDBOX</small>
          <h3>
            {fields.length ? 'Change the workload' : 'Inspect diagram stages'}
          </h3>
        </div>
        <button
          onClick={() => {
            setError('');
            if (generic) {
              if (fields.length) reset();
              else setAnimate(!animate);
            } else setInputs({ ...inputs, fail: inputs.fail ? 0 : 1 });
          }}
        >
          {generic
            ? fields.length
              ? 'Reset estimates'
              : animate
                ? 'Hide flow animation'
                : 'Show flow animation'
            : inputs.fail
              ? 'Restore component'
              : topic.id === 'cache'
                ? 'Disable cache'
                : topic.id === 'lb'
                  ? 'Fail a server'
                  : 'Pause a consumer'}
        </button>
      </div>
      <div className="vr-labgrid">
        {fields.map(([key, label, min, max, step]) => (
          <label key={key}>
            <span>
              {label}
              {!generic && ' · ' + fmt(inputs[key])}
            </span>
            <input
              aria-label={label}
              type={generic ? 'number' : 'range'}
              min={min}
              max={max}
              step={step}
              value={Number.isFinite(inputs[key]) ? inputs[key] : ''}
              onChange={(e) => {
                const n = Number(e.target.value);
                if (
                  !e.target.value ||
                  !Number.isFinite(n) ||
                  n < min ||
                  n > max ||
                  (key === 'textPct' && n + inputs.imagePct > 100) ||
                  (key === 'imagePct' && n + inputs.textPct > 100)
                ) {
                  setError(
                    framework
                      ? 'Enter a valid number within the allowed range.'
                      : 'Enter a valid value. Previous valid estimate retained. Text and image shares cannot exceed 100% combined.',
                  );
                  if (framework) setInputs({ ...inputs, [key]: NaN });
                  return;
                }
                setError('');
                setInputs({ ...inputs, [key]: n });
              }}
            />
          </label>
        ))}
        {generic && (
          <label>
            Highlighted stage
            <select
              aria-label="Highlighted stage"
              value={highlight}
              onChange={(e) => setHighlight(+e.target.value)}
            >
              <option value={-1}>All stages</option>
              {groups.map((g) => (
                <option key={g} value={g}>
                  {coords
                    .filter((n) => n.g === g)
                    .map((n) => n.label)
                    .join(' / ')}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      {error && <p role="alert">{error}</p>}
      <p className="vr-foot">{foot}</p>
    </section>
  );
}
