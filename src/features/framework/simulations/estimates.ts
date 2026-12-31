import type {
  Inputs,
  Metric,
} from '../../visual-reference/visual-reference.types.ts';
export const frameworkDefaults: Inputs = {
  availability: 99.99,
  users: 1000000,
  perUser: 100,
  peak: 5,
  readPct: 80,
  records: 1000000,
  sizeKB: 2,
  days: 365,
  copies: 3,
  hotGB: 10,
  overhead: 20,
  transferRPS: 5000,
  payloadKB: 100,
  peakRPS: 6000,
  serverRPS: 500,
  util: 70,
};
export type FrameworkField = [string, string, number, number, number];
const fields: FrameworkField[] = [
  ['availability', 'Availability (%)', 0, 100, 0.001],
  ['users', 'Daily active users / clients', 0, 1e12, 1],
  ['perUser', 'Requests per client / day', 0, 1e9, 1],
  ['peak', 'Peak factor', 1, 100, 0.1],
  ['readPct', 'Read requests (%)', 0, 100, 0.1],
  ['records', 'New records / day', 0, 1e12, 1],
  ['sizeKB', 'Average record size (KB)', 0, 1e9, 0.1],
  ['days', 'Retention days', 0, 36500, 1],
  ['copies', 'Total copies', 1, 100, 1],
  ['hotGB', 'Hot dataset (GB)', 0, 1e9, 0.1],
  ['overhead', 'Extra memory overhead (%)', 0, 1000, 0.1],
  ['transferRPS', 'Transfers / second', 0, 1e12, 1],
  ['payloadKB', 'Payload (KB)', 0, 1e9, 0.1],
  ['peakRPS', 'Peak requests / second', 0, 1e12, 1],
  ['serverRPS', 'Tested RPS per server', 0.001, 1e12, 0.1],
  ['util', 'Target utilization (%)', 0.01, 100, 0.1],
];
const keys: Record<string, string[]> = {
  availability: ['availability'],
  throughput: ['users', 'perUser', 'peak'],
  ratio: ['users', 'perUser', 'readPct'],
  storage: ['records', 'sizeKB', 'days', 'copies'],
  cache: ['hotGB', 'overhead'],
  bandwidth: ['transferRPS', 'payloadKB'],
  servers: ['peakRPS', 'serverRPS', 'util'],
};
export const relatedCalculator: Record<string, string> = {
  availability: 'calc-4',
  throughput: 'calc-0',
  ratio: 'calc-14',
  storage: 'calc-1',
  cache: 'calc-2',
  bandwidth: 'calc-3',
  servers: 'calc-5',
};
export const frameworkFields = (kind: string) =>
  (keys[kind] ?? []).map((k) => fields.find((f) => f[0] === k)!);
const f = (x: number) =>
  x.toLocaleString('en-US', { maximumFractionDigits: 2 });
const bytes = (x: number) => {
  let i = 0;
  const u = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB'];
  while (x >= 1000 && i < u.length - 1) {
    x /= 1000;
    i++;
  }
  return f(x) + ' ' + u[i];
};
export function frameworkEstimate(
  kind: string,
  a: Inputs,
): { values: Metric[]; working: string; foot: string } | undefined {
  if (!keys[kind]) return;
  const v = (label: string, value: number | string, unit: string): Metric => [
    label,
    typeof value === 'number' ? f(value) : value,
    unit,
  ];
  if (
    frameworkFields(kind).some(
      ([k, , min, max, step]) =>
        !Number.isFinite(a[k]) ||
        a[k] < min ||
        a[k] > max ||
        (step === 1 &&
          ['users', 'records', 'days', 'copies', 'perUser'].includes(k) &&
          !Number.isInteger(a[k])),
    )
  )
    return {
      values: [v('Invalid input', '—', 'Correct the highlighted fields')],
      working: 'Enter valid values to calculate.',
      foot: 'No estimate shown while inputs are invalid.',
    };
  const d = a.users * a.perUser,
    r = (d * a.readPct) / 100,
    w = d - r;
  switch (kind) {
    case 'availability': {
      const mins = 525600 * (1 - a.availability / 100);
      return {
        values: [
          v('Availability', f(a.availability) + '%', 'time-based target'),
          v('Annual downtime', f(mins) + ' min', '365 days'),
          v(
            'Monthly downtime',
            f(43200 * (1 - a.availability / 100)) + ' min',
            '30 days',
          ),
        ],
        working: `Annual downtime = 525,600 × (1 − ${a.availability}/100)\n= ${f(mins)} minutes`,
        foot: 'Time-based budget; request-based SLOs require a different denominator.',
      };
    }
    case 'throughput':
      return {
        values: [
          v('Daily requests', d, 'requests/day'),
          v('Average RPS', d / 86400, 'requests/sec'),
          v('Peak RPS', (d / 86400) * a.peak, 'requests/sec'),
        ],
        working: `Daily = ${f(a.users)} × ${f(a.perUser)} = ${f(d)}\nAverage = daily ÷ 86,400 = ${f(d / 86400)}\nPeak = average × ${a.peak} = ${f((d / 86400) * a.peak)}`,
        foot: 'Constant daily activity; full precision until formatting.',
      };
    case 'ratio':
      return {
        values: [
          v('Read RPS', r / 86400, 'average'),
          v('Write RPS', w / 86400, 'average'),
          v(
            'Read : write',
            w ? f(r / w) + ':1' : r ? 'Read only' : 'No traffic',
            'request ratio',
          ),
        ],
        working: `Reads/day = ${f(d)} × ${a.readPct}% = ${f(r)}\nWrites/day = ${f(d)} − ${f(r)} = ${f(w)}\nDivide each by 86,400 for average RPS.`,
        foot: 'Logical request mix; internal operations may differ.',
      };
    case 'storage': {
      const daily = a.records * a.sizeKB * 1000,
        ret = daily * a.days;
      return {
        values: [
          v('Logical / day', bytes(daily), 'decimal units'),
          v('Retained data', bytes(ret), f(a.days) + ' days'),
          v('Total copies', bytes(ret * a.copies), a.copies + ' copies'),
        ],
        working: `Daily = ${f(a.records)} × ${a.sizeKB} KB = ${bytes(daily)}\nRetained = daily × ${a.days} = ${bytes(ret)}\nCopies = retained × ${a.copies} = ${bytes(ret * a.copies)}`,
        foot: 'Constant ingestion; excludes indexes, backups and logs.',
      };
    }
    case 'cache':
      return {
        values: [
          v('Hot data', bytes(a.hotGB * 1e9), 'distinct working set'),
          v(
            'Extra memory',
            bytes((a.hotGB * 1e9 * a.overhead) / 100),
            'illustrative overhead',
          ),
          v(
            'Allocated memory',
            bytes(a.hotGB * 1e9 * (1 + a.overhead / 100)),
            'before redundancy',
          ),
        ],
        working: `Memory = ${a.hotGB} GB × (1 + ${a.overhead}/100)\n= ${bytes(a.hotGB * 1e9 * (1 + a.overhead / 100))}`,
        foot: 'Extra overhead is a preview assumption, not a figure from the blueprint.',
      };
    case 'bandwidth': {
      const rate = a.transferRPS * a.payloadKB * 1000;
      return {
        values: [
          v('Payload rate', bytes(rate) + '/s', 'one direction'),
          v('Network rate', f((rate * 8) / 1e9) + ' Gbps', 'decimal bits/sec'),
          v('Payload / day', bytes(rate * 86400), 'constant rate assumption'),
        ],
        working: `Bytes/s = ${f(a.transferRPS)} × ${a.payloadKB} KB = ${bytes(rate)}/s\nBits/s = bytes/s × 8 = ${f((rate * 8) / 1e9)} Gbps`,
        foot: 'One direction at entered rate; excludes protocol overhead. Daily total assumes constant rate, not merely a peak.',
      };
    }
    case 'servers': {
      const safe = (a.serverRPS * a.util) / 100,
        count = Math.ceil(a.peakRPS / safe);
      return {
        values: [
          v('Peak RPS', a.peakRPS, 'incoming demand'),
          v('Safe RPS / server', safe, 'utilization target'),
          v('Servers', count, 'before redundancy'),
        ],
        working: `Safe capacity = ${a.serverRPS} × ${a.util}% = ${f(safe)} RPS\nServers = ceil(${f(a.peakRPS)} / ${f(safe)}) = ${f(count)}`,
        foot: 'Initial capacity only; reserve redundancy and benchmark at target latency.',
      };
    }
  }
}
