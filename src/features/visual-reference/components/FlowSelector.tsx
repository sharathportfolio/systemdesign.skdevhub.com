
'use client';

import type { SceneFlow } from '../visual-reference.types';

type FlowSelectorProps = {
  flows: SceneFlow[];
  activeIndex: number;
  onChange: (index: number) => void;
};

export default function FlowSelector({
  flows,
  activeIndex,
  onChange,
}: FlowSelectorProps) {
  if (flows.length <= 1) {
    return null;
  }

  return (
    <div
      className="vr-flow-selector"
      role="group"
      aria-label="Select visual flow"
    >
      {flows.map((flow, index) => (
        <button
          key={index}
          type="button"
          className={`vr-flow-option ${
            activeIndex === index ? 'active' : ''
          }`}
          aria-pressed={activeIndex === index}
          onClick={() => onChange(index)}
        >
          {flow.title}
        </button>
      ))}
    </div>
  );
}
