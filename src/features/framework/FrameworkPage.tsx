import Link from 'next/link';

import { Heading } from '@/components/common/PageParts';

import {
  pathFor,
  type Entry,
} from '@/lib/content/catalog';

import {
  topics,
} from '@/features/visual-reference/topic-registry';

import FrameworkBlueprint from './components/FrameworkBlueprint';

const frameworkSteps = [
  'Requirements',
  'Capacity',
  'API',
  'HLD',
  'Deep dive',
  'Bottlenecks',
  'Trade-offs',
];

export default function FrameworkPage({
  entry,
}: {
  entry: Entry;
}) {
  return (
    <>
      {/* Page heading */}
      <Heading
        eyebrow="01 / DESIGN FRAMEWORK"
        title="One framework. Any system"
        description="A practical system design blueprint: from the problem to a validated architecture."
      />

      {/* Existing overview */}
      <div className="panel section">
        <div className="eyebrow">
          VISUAL DESIGN BLUEPRINT
        </div>

        <h2>
          Design progressively, not technology first
        </h2>

        <p>
          Seven technical phases across six existing
          steps. Visual scenes, practical examples,
          assumptions and selected original technical
          notes.
        </p>

        <div className="flow">
          {frameworkSteps.map((title, index) => (
            <span key={title}>
              {index > 0 && ' → '}

              <span className="node">
                {title}
              </span>
            </span>
          ))}
        </div>

        <Link
          className="primary"
          href={pathFor('step-0')}
        >
          Start with requirements →
        </Link>
      </div>

      {/* New visual system design roadmap */}
      <FrameworkBlueprint />

      {/* Existing framework topic cards */}
      <div className="grid two">
        {Array.from(
          { length: 6 },
          (_, i) => topics['step-' + i],
        ).map((topic, index) => (
          <Link
            key={topic.routeId}
            className="tile step"
            href={pathFor(topic.routeId)}
          >
            <span className="stepnum">
              {String(index + 1).padStart(2, '0')}
            </span>

            <div>
              <h3>{topic.title}</h3>

              <p>{topic.subtitle}</p>

              <small>
                {topic.scenes.length} visual scenes
              </small>
            </div>
          </Link>
        ))}
      </div>

      {/* Existing technical deliverables */}
      <div className="panel section">
        <h2>Technical deliverables</h2>

        <p>
          Scoped requirements, capacity report,
          API contracts, architecture, detailed
          decisions and validation evidence.
        </p>

        <Link href="/calculators/">
          Open universal Calculator Lab →
        </Link>
      </div>
    </>
  );
}