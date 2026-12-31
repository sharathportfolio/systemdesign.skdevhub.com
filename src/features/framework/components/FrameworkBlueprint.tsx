import Link from 'next/link';

import {
  Network,
  ClipboardList,
  Calculator,
  Code2,
  Database,
  Activity,
  Scale,
  Layers,
  ChevronDown,
  ArrowUpRight,
  CornerDownRight,
  CheckCircle2,
} from 'lucide-react';

import { pathFor } from '@/lib/content/catalog';

import {
  frameworkBlueprint,
  type FrameworkPhase,
} from '../data/framework-blueprint';

const phaseIcons = [
  ClipboardList,
  Calculator,
  Code2,
  Network,
  Database,
  Activity,
  Scale,
];

// Reusable connector between phases
function FlowConnector() {
  return (
    <div
      className="flex flex-col items-center"
      aria-hidden="true"
    >
      <div className="h-6 w-px bg-primary/30" />

      <ChevronDown
        size={20}
        className="text-primary/60"
      />
    </div>
  );
}

// Reusable architecture phase
function PhaseCard({
  phase,
}: {
  phase: FrameworkPhase;
}) {
  const Icon = phaseIcons[phase.id - 1] ?? Layers;

  return (
    <article
      className="
        group
        overflow-hidden
        rounded-xl
        border
        border-border
        bg-card
        transition-colors
        duration-200
        hover:border-primary/40
      "
    >
      {/* Phase heading */}
      <Link
        href={pathFor(phase.routeId)}
        className="
          flex
          items-center
          gap-4
          p-4
          sm:p-5
        "
      >
        {/* Step number */}
        <div
          className="
            flex
            h-12
            w-12
            shrink-0
            items-center
            justify-center
            rounded-lg
            border
            border-primary/20
            bg-primary/10
            text-lg
            font-semibold
            text-primary
          "
        >
          {String(phase.id).padStart(2, '0')}
        </div>

        {/* Title and description */}
        <div className="min-w-0 flex-1">
          <h3
            className="
              !m-0
              text-sm
              font-semibold
              uppercase
              tracking-wide
              text-primary
              sm:text-base
            "
          >
            {phase.title}
          </h3>

          <p
            className="
              !mb-0
              !mt-1
              text-xs
              leading-relaxed
              text-muted
              sm:text-sm
            "
          >
            {phase.description}
          </p>
        </div>

        {/* Phase icon */}
        <Icon
          size={22}
          className="
            hidden
            shrink-0
            text-muted
            sm:block
          "
        />

        <ArrowUpRight
          size={17}
          className="
            shrink-0
            text-muted
            transition-colors
            group-hover:text-primary
          "
        />
      </Link>

      {/* Technical topics */}
      <ul
        className="
          !m-0
          grid
          list-none
          grid-cols-1
          gap-x-6
          gap-y-3
          border-t
          border-border
          bg-background/40
          !p-5
          sm:grid-cols-2
        "
      >
        {phase.topics.map((topic) => (
          <li
            key={topic}
            className="
              flex
              items-center
              gap-3
              text-sm
              leading-relaxed
              text-foreground/80
            "
          >
            <CornerDownRight
              size={16}
              className="
                shrink-0
                text-primary/60
              "
            />

            <span>{topic}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

// Reusable start/end node
function BlueprintNode({
  final = false,
}: {
  final?: boolean;
}) {
  const Icon = final ? CheckCircle2 : Network;

  return (
    <div
      className="
        rounded-xl
        border
        border-primary/40
        bg-primary/10
        px-5
        py-7
        text-center
      "
    >
      <Icon
        size={32}
        className="mx-auto mb-3 text-primary"
      />

      <h3
        className="
          !m-0
          text-lg
          font-semibold
          uppercase
          tracking-wider
          text-primary
          sm:text-xl
        "
      >
        {final
          ? 'Production-Ready Architecture'
          : 'System Design'}
      </h3>

      <p
        className="
          !mb-0
          !mt-2
          text-sm
          text-muted
        "
      >
        {final
          ? 'Scalable · Reliable · Secure · Validated'
          : 'From requirements to production'}
      </p>
    </div>
  );
}

export default function FrameworkBlueprint() {
  return (
    <section
      className="panel section"
      aria-label="Complete system design roadmap"
    >
      {/* Section heading */}
      <div className="mb-6">
        <div className="eyebrow">
          COMPLETE DESIGN WORKFLOW
        </div>

        <h2>System Design Roadmap</h2>

        <p>
          Follow the seven technical phases from
          requirement gathering to a validated
          production architecture.
        </p>
      </div>

      <div className="mx-auto w-full max-w-4xl">
        {/* Starting node */}
        <BlueprintNode />

        {/* Architecture phases */}
        {frameworkBlueprint.map((phase) => (
          <div key={phase.id}>
            <FlowConnector />

            <PhaseCard phase={phase} />
          </div>
        ))}

        {/* Final node */}
        <FlowConnector />

        <BlueprintNode final />
      </div>
    </section>
  );
}