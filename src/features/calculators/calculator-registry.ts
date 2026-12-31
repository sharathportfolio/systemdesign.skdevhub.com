import c0 from './throughput/throughput.formula.ts';
import c1 from './storage/storage.formula.ts';
import c2 from './cache-memory/cache-memory.formula.ts';
import c3 from './network-bandwidth/network-bandwidth.formula.ts';
import c4 from './availability/availability.formula.ts';
import c5 from './server-estimation/server-estimation.formula.ts';
import c6 from './database-capacity/database-capacity.formula.ts';
import c7 from './fan-out/fan-out.formula.ts';
import c8 from './cdn-traffic/cdn-traffic.formula.ts';
import c9 from './infrastructure-cost/infrastructure-cost.formula.ts';
import c10 from './base62-capacity/base62-capacity.formula.ts';
import c11 from './unit-conversion/unit-conversion.formula.ts';
import c12 from './traffic-growth/traffic-growth.formula.ts';
import c13 from './cache-hit-ratio/cache-hit-ratio.formula.ts';
import c14 from './read-write-ratio/read-write-ratio.formula.ts';
import c15 from './database-connections/database-connections.formula.ts';
import c16 from './queue-capacity/queue-capacity.formula.ts';
import c17 from './rate-limiter/rate-limiter.formula.ts';
import c18 from './network-latency/network-latency.formula.ts';
import c19 from './concurrency/concurrency.formula.ts';
import c20 from './replication-overhead/replication-overhead.formula.ts';
import c21 from './data-transfer-cost/data-transfer-cost.formula.ts';
import c22 from './hash-collision/hash-collision.formula.ts';
import c23 from './connected-capacity/connected-capacity.formula.ts';
import { evaluate, defaultsFor } from './shared/formula-utils.ts';
export const calcs = [c0, c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15, c16, c17, c18, c19, c20, c21, c22, c23];
export const defaults = (i: number) => defaultsFor(calcs[i]);
export function calculate(i: number, input: Record<string, string | number> = {}) {
    if (!calcs[i])
        throw Error('Unknown calculator');
    return evaluate(calcs[i], input);
}
