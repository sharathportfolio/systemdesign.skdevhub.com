import {
  frameworkDefaults,
  frameworkFields,
  frameworkEstimate,
} from '../../framework/simulations/estimates.ts';
import type {
  Inputs,
  Metric,
  VisualTopic,
  Scene,
} from '../visual-reference.types.ts';
export const fmt = (n: number) =>
  n.toLocaleString('en-US', { maximumFractionDigits: 2 });
export function bytes(n: number) {
  const u = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB'];
  let i = 0;
  while (n >= 1000 && i < u.length - 1) {
    n /= 1000;
    i++;
  }
  return fmt(n) + ' ' + u[i];
}
export function defaults(t: VisualTopic): Inputs {
  return {
    ...(t.routeId.startsWith('step-') ? frameworkDefaults : {}),
    rate: t.id === 'lb' ? 5000 : t.id === 'cache' ? 10000 : 1000,
    capacity: t.id === 'lb' ? 2000 : 400,
    hit: 85,
    fail: 0,
    dau: 500000000,
    creators: 10,
    views: 100,
    batch: 20,
    posts: 50000000,
    textPct: 20,
    imagePct: 60,
    textKB: 100,
    imageMB: 0.5,
    videoMB: 20,
    years: 10,
    cachePct: 1,
    followers: ['ig-12', 'ig-22'].includes(t.routeId) ? 100000000 : 3,
    events: 1,
  };
}
export function sceneInputs(
  t: VisualTopic,
  s: Scene,
  m: Inputs
): Inputs {
  const sceneType = s[6] ?? '';

  return {
    ...m,
    fail: ['failure', 'drain', 'down', 'worker-failure'].includes(sceneType)
      ? 1
      : 0,
    hit:
      t.id === 'cache' && sceneType === 'hit'
        ? 100
        : t.id === 'cache' && sceneType === 'miss'
          ? 0
          : 85,
  };
}
export type Field = [
  key: string,
  label: string,
  min: number,
  max: number,
  step: number,
];
const fields: Record<string, Field> = {
  dau: ['dau', 'Daily active users', 0, 1e12, 1],
  creators: ['creators', 'Creators (%)', 0, 100, 0.1],
  views: ['views', 'Post views per user / day', 0, 1e8, 1],
  batch: ['batch', 'Posts per API response', 1, 1e6, 1],
  posts: ['posts', 'New posts / day', 0, 1e12, 1],
  textPct: ['textPct', 'Text share (%)', 0, 100, 0.1],
  imagePct: ['imagePct', 'Image share (%)', 0, 100, 0.1],
  textKB: ['textKB', 'Text size (KB)', 0, 1e9, 0.1],
  imageMB: ['imageMB', 'Image size (MB)', 0, 1e9, 0.01],
  videoMB: ['videoMB', 'Video size (MB)', 0, 1e9, 0.1],
  years: ['years', 'Years retained', 0, 100, 0.1],
  cachePct: ['cachePct', 'Rough cache fraction (%)', 0, 100, 0.1],
  followers: ['followers', 'Followers per post', 0, 1e12, 1],
  events: ['events', 'Number of posts', 0, 1e9, 1],
};
export function simulationFields(t: VisualTopic, s: Scene): Field[] {
  if (t.routeId.startsWith('step-')) return frameworkFields(s[8] ?? '');
  if (t.id !== 'generic')
    return [
      [
        'rate',
        t.id === 'lb'
          ? 'Incoming requests / sec'
          : t.id === 'cache'
            ? 'Read requests / sec'
            : 'Messages arriving / sec',
        0,
        t.id === 'lb' ? 15000 : t.id === 'cache' ? 30000 : 5000,
        100,
      ],
      t.id === 'cache'
        ? ['hit', 'Cache hit ratio (%)', 0, 100, 1]
        : [
            'capacity',
            t.id === 'lb'
              ? 'Capacity per server / sec'
              : 'Capacity per consumer / sec',
            100,
            t.id === 'lb' ? 5000 : 2000,
            100,
          ],
    ];
  const k = s[8];
  const keys =
    k === 'write'
      ? ['dau', 'creators']
      : k === 'read' || k === 'api'
        ? ['dau', 'views', 'batch']
        : k === 'storage'
          ? [
              'posts',
              'textPct',
              'imagePct',
              'textKB',
              'imageMB',
              'videoMB',
              'years',
            ]
          : k === 'cache'
            ? ['posts', 'cachePct']
            : k === 'network'
              ? ['posts', 'dau', 'views']
              : k === 'fanout' || k === 'celebrity'
                ? ['followers', 'events']
                : [];
  return keys.map((k) => fields[k]);
}
export function metrics(
  t: VisualTopic,
  s: Scene,
  m: Inputs,
  counts: [number, number, number],
): {
  values: Metric[];
  foot: string;
  count: number;
  failed: number;
  hit: number;
  db: number;
  cap: number;
  working?: string;
} {
  if (t.routeId.startsWith('step-')) {
    const estimate = frameworkEstimate(s[8] ?? '', m);
    if (estimate)
      return { ...estimate, count: 0, failed: 0, hit: 0, db: 0, cap: 0 };
  }
  let count = 0,
    failed = m.fail ? 1 : 0,
    hit = 0,
    db = 0,
    cap = 0,
    values: Metric[] = [],
    foot = 'Conceptual relationships, not measured traffic.';
  let k = s[6];
  const v = (label: string, n: number | string, unit: string): Metric => [
    label,
    typeof n === 'number' ? fmt(n) : n,
    unit,
  ];
  if (t.id === 'lb') {
    count = k === 'single' ? 1 : 3;
    cap =
      Math.max(0, count - failed) * m.capacity +
      (k === 'weighted' && count - failed > 0 ? m.capacity * 2 : 0);
    values = [
      v('Incoming traffic', m.rate, 'requests / sec'),
      v('Healthy capacity', cap, 'requests / sec'),
      v('Excess demand', Math.max(0, m.rate - cap), 'requests / sec'),
    ];
    foot =
      'Capacity model; excess demand is not a prediction of dropped requests.';
  } else if (t.id === 'cache') {
    hit = k === 'none' || failed ? 0 : m.hit;
    db = m.rate * (1 - hit / 100);
    values = [
      v('Incoming reads', m.rate, 'requests / sec'),
      v('Cache hits', m.rate - db, 'requests / sec'),
      v('Database reads', db, 'requests / sec'),
    ];
    foot = 'One database read per miss; excludes retries and coalescing.';
  } else if (t.id === 'queue') {
    count = k === 'sync' || k === 'publish' ? 1 : 3;
    cap = Math.max(0, count - failed) * m.capacity;
    values = [
      v('Arrival rate', m.rate, 'messages / sec'),
      v('Processing capacity', cap, 'messages / sec'),
      v('Backlog growth', Math.max(0, m.rate - cap), 'messages / sec'),
    ];
    foot = 'Steady arrival and equal worker capacities; excludes retries.';
  } else {
    let size =
        (m.textPct / 100) * m.textKB * 1000 +
        (m.imagePct / 100) * m.imageMB * 1e6 +
        (1 - (m.textPct + m.imagePct) / 100) * m.videoMB * 1e6,
      b = m.posts * size,
      r = m.dau * m.views,
      w = (m.dau * m.creators) / 100;
    switch (s[8]) {
      case 'write':
        values = [
          v('Daily post creations', w, 'posts/day'),
          v('Average write RPS', w / 86400, 'post creates/sec'),
          v('Creator fraction', m.creators + '%', 'one post per creator'),
        ];
        foot = 'Excludes likes, comments, follows and internal writes.';
        break;
      case 'read':
      case 'api':
        values = [
          v('Daily post views', r, 'views/day'),
          v('Post views / second', r / 86400, 'logical views/sec'),
          v('Feed API RPS', r / Math.max(1, m.batch) / 86400, 'requests/sec'),
        ];
        foot = 'Assumes full response batches.';
        break;
      case 'storage':
        values = [
          v('Average post size', bytes(size), 'weighted average'),
          v('Daily storage', bytes(b), 'logical bytes/day'),
          v('Retained storage', bytes(b * 365 * m.years), m.years + ' years'),
        ];
        foot = 'Decimal units, constant ingestion, excludes replication.';
        break;
      case 'cache':
        values = [
          v('Daily storage', bytes(b), 'logical'),
          v('Rough cache fraction', m.cachePct + '%', 'of daily storage'),
          v(
            'Rough cache estimate',
            bytes((b * m.cachePct) / 100),
            'not a working-set recommendation',
          ),
        ];
        break;
      case 'network':
        values = [
          v('Average ingress', bytes(b / 86400) + '/s', 'uploads'),
          v(
            'Theoretical egress',
            bytes((r * size) / 86400) + '/s',
            'full payload per view',
          ),
          v(
            'Daily theoretical egress',
            bytes(r * size),
            'before delivery optimizations',
          ),
        ];
        foot =
          'Independent upload and view assumptions; not measured CDN bandwidth.';
        break;
      case 'fanout':
      case 'celebrity':
        values = [
          v('Posts', m.events, 'post events'),
          v('Followers per post', m.followers, 'eligible recipients'),
          v('Logical feed updates', m.events * m.followers, 'fan-out on write'),
        ];
        foot =
          'One logical feed insert per eligible follower; excludes retries and filtering.';
        break;
      default:
        values = [
          v('Visual stages', counts[0], 'in this scene'),
          v('Components', counts[1], 'conceptual elements'),
          v('Connections', counts[2], 'illustrated relationships'),
        ];
    }
  }
  return { values, foot, count, failed, hit, db, cap };
}
