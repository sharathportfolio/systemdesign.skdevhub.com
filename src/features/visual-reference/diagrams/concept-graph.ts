import { sixDesignGraph } from '../../system-designs-six/graph.ts';
import { systemDesignGraph } from '../../system-designs/system-design-graph.ts';
import { node, edge, escapeSvg } from './svg-shapes.ts';
import { frameworkGraphs } from './framework-graphs.ts';
import { instagramGraphs } from './instagram-graphs.ts';
import type {
  VisualTopic,
  Scene
} from '../visual-reference.types.ts';
import { notificationGraph } from '../../notification-system/notification-graph.ts';

export function graph(
  t: VisualTopic,
  s: Scene,
  index: number
) {
 const sixLayout = sixDesignGraph(t, s, index);
 if (sixLayout) return sixLayout;

  const newDesignLayout = systemDesignGraph(t, s, index);
  if (newDesignLayout) return newDesignLayout;

  const notificationLayout = notificationGraph(
  t,
  s,
  index
);

if (notificationLayout) {
  return notificationLayout;
}
  const groups = s[6]!
    .split('>')
    .map(x =>
      x.trim()
        .split('+')
        .map(y => y.trim())
    );

  const explicit =
  (s[10]?.length ?? 0) > 0
    ? undefined
    : t.routeId.startsWith('ig-')
      ? instagramGraphs[
          t.routeId.slice(3) + ':' + index
        ]
      : t.routeId.startsWith('step-')
        ? frameworkGraphs[
            t.routeId.slice(5) + ':' + index
          ]
        : undefined;
  const stages = explicit
    ? Math.max(...explicit[0].map(a => a[1])) + 1
    : groups.length;

  const scale = Math.min(
    1,
    4.8 / Math.max(1, stages),
    stages > 1 ? 596 / (stages - 1) / 148 : 1
  );

  const raw = explicit
    ? explicit[0].map(([label, g, row]) => ({
        label,
        g,
        row
      }))
    : groups.flatMap((a, g) =>
        a.map((label, j) => ({
          label,
          g,
          row: j - (a.length - 1) / 2
        }))
      );

  // Calculate minimum spacing between nodes.
  let minGap = 1;

  for (let g = 0; g < stages; g++) {
    const rows = raw
      .filter(n => n.g === g)
      .map(n => n.row)
      .sort((a, b) => a - b);

    for (let j = 1; j < rows.length; j++) {
      if (rows[j] > rows[j - 1]) {
        minGap = Math.min(
          minGap,
          rows[j] - rows[j - 1]
        );
      }
    }
  }

  // Maintain spacing instead of compressing nodes.
  const pitch = Math.max(
    112,
    134 * scale / minGap
  );

  const minY = Math.min(
    ...raw.map(n => n.row * pitch)
  );

  const maxY = Math.max(
    ...raw.map(n => n.row * pitch)
  );

  // Automatically calculate canvas height.
  const height = Math.max(
    350,
    Math.ceil(maxY - minY + 110 * scale + 40)
  );

  const center = (minY + maxY) / 2;

  const coords = raw.map(({ label, g, row }) => ({
    label,
    g,
    x: stages === 1
      ? 380
      : 82 + g * 596 / (stages - 1),

    y: height / 2
      + row * pitch
      - center
      - 5 * scale
  }));

  const links: [number, number][] = explicit
    ? explicit[1]
    : [];

  if (!explicit) {
    coords.forEach((a, i) =>
      coords.forEach((b, j) => {
        if (b.g === a.g + 1) {
          links.push([i, j]);
        }
      })
    );
  }

  return {
    coords,
    links,
    stages,
    scale,
    height
  };
}

export function conceptGraph(
  t: VisualTopic,
  s: Scene,
  i: number,
  highlight: number,
  animate: boolean,
  speed: number
) {
  const { coords, links, scale } = graph(t, s, i);

  let html = '';

  // Render connections.
  for (const [a, b] of links) {
    const n = coords[a];
    const m = coords[b];

    const dir = m.x >= n.x ? 1 : -1;

    const active =
      highlight < 0 ||
      n.g === highlight ||
      m.g === highlight;

    html += `
      <g opacity="${active ? 1 : 0.3}">
        ${edge(
          n.x + dir * 61 * scale,
          n.y,
          m.x - dir * 61 * scale,
          m.y,
          animate && active,
          false,
          '',
          speed
        )}
      </g>
    `;
  }

  // Render architecture nodes.
  for (const n of coords) {
    const type =
      /db|database|replica|partition|storage|store|table|index/i.test(n.label)
        ? 'db'
        : /client|user|reader|writer|sender|producer|publisher|request/i.test(n.label)
          ? 'client'
          : /cache|redis/i.test(n.label)
            ? 'cache'
            : /queue|buffer|topic/i.test(n.label)
              ? 'queue'
              : /server|worker|service|instance|function/i.test(n.label)
                ? 'server'
                : 'router';

    const lines: string[] = [''];

    for (const word of n.label.split(' ')) {
      const k = lines.length - 1;

      if (
        lines[k] &&
        lines[k].length + word.length > 16
      ) {
        lines.push(word);
      } else {
        lines[k] += (lines[k] ? ' ' : '') + word;
      }
    }

    html += `
      <g
        data-stage="${n.g}"
        role="button"
        tabindex="0"
        aria-label="Highlight ${escapeSvg(n.label)}"
        opacity="${
          highlight < 0 || highlight === n.g
            ? 1
            : 0.36
        }"
        transform="
          translate(${n.x} ${n.y})
          scale(${scale})
        "
      >
        <rect
          x="-62"
          y="-50"
          width="124"
          height="110"
          rx="12"
          fill="#1a2119"
          stroke="${
            highlight === n.g
              ? '#c2f36c'
              : s[1] === 'Problem'
                ? '#a96c65'
                : '#60734e'
          }"
        />

        <g transform="scale(.65)">
          ${node(0, -20, '', '', type)}
        </g>

        <text
          y="24"
          text-anchor="middle"
          font-size="11"
          fill="#edf0e9"
        >
          ${lines
            .map(
              (l, j) => `
                <tspan
                  x="0"
                  dy="${j ? 13 : 0}"
                >${escapeSvg(l)}</tspan>
              `
            )
            .join('')}
        </text>
      </g>
    `;
  }

  return html;
}