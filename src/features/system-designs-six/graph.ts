// Separate paths use "; " and share nodes only by explicit label.
// Cycle-safe graph: a repeated upstream destination becomes a distinct return node.
import type {
  Scene,
  VisualTopic,
} from '../visual-reference/visual-reference.types';
type Node = { label: string; g: number; x: number; y: number };
type Link = [number, number];
export function designGraph(flow: string) {
  const coords: Node[] = [],
    links: Link[] = [],
    ids = new Map<string, number>();
  const add = (label: string, force = false) => {
    if (!force && ids.has(label)) return ids.get(label)!;
    const i = coords.length;
    coords.push({ label, g: 0, x: 0, y: 0 });
    if (!force) ids.set(label, i);
    return i;
  };
  const crosses = (a: number, b: number) => {
    const seen = new Set<number>(),
      todo = [b];
    while (todo.length) {
      const n = todo.pop()!;
      if (n === a) return true;
      if (seen.has(n)) continue;
      seen.add(n);
      for (const [x, y] of links) if (x === n) todo.push(y);
    }
    return false;
  };
  for (const path of flow.split(/;\s*/)) {
    let last: number[] = [];
    for (const stage of path.split(/\s*>\s*/)) {
      const current = stage
        .split(/\s+\+\s+/)
        .filter(Boolean)
        .map((label) => {
          let id = add(label.trim());
          if (last.some((a) => crosses(a, id)))
            id = add(label.trim() + ' · return', true);
          for (const a of last)
            if (!links.some(([x, y]) => x === a && y === id))
              links.push([a, id]);
          return id;
        });
      last = current;
    }
  }
  if (!coords.length) throw new Error('Empty diagram');
  for (let i = 0; i < coords.length; i++)
    for (const [a, b] of links)
      coords[b].g = Math.max(coords[b].g, coords[a].g + 1);
  const stages = 1 + Math.max(...coords.map((n) => n.g));
  const columns = Array.from({ length: stages }, (_, i) =>
    coords.filter((n) => n.g === i),
  );
  const rows = Math.max(...columns.map((c) => c.length));
  // Fit both stock 760×350 canvas and the later height-aware canvas.
  const height = 350,
    scale = Math.min(
      1,
      596 / Math.max(1, stages - 1) / 146,
      280 / Math.max(1, rows) / 116,
    );
  columns.forEach((col, i) =>
    col.forEach((n, j) => {
      n.x = stages === 1 ? 380 : 82 + (i * 596) / (stages - 1);
      n.y =
        height / 2 +
        (j - (col.length - 1) / 2) * Math.min(116, 280 / Math.max(1, rows));
    }),
  );
  return { coords, links, stages, scale, height };
}
export function sixDesignGraph(t: VisualTopic, s: Scene, index: number) {
  if (
    !/^sd6-(distributed-logging|rate-limiter|url-shortener|instagram|notification|youtube)-\d+$/.test(
      t.routeId
    )
  ) {
    return undefined;
  }

  const graph = s[6];

  if (!graph) {
    return undefined;
  }

  return designGraph(graph);
}
