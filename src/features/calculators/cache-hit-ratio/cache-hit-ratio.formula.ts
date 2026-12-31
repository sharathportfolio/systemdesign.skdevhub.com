import { field, num, short, bytes, dur, rows, adv, type CalculatorDefinition } from '../shared/formula-utils.ts';
const definition: CalculatorDefinition = adv('Cache hit ratio', 'Estimate database traffic avoided.', [field('rps', 'Read RPS', 10000), field('hit', 'Hit ratio %', 90, 0, 100)], v => [['Cache hits/s', num(v.rps * v.hit / 100)], ['Database misses/s', num(v.rps * (1 - v.hit / 100))], ['Misses/day', short(v.rps * (1 - v.hit / 100) * 86400)]], 'Misses = Reads × (1 − hit ratio)', 'Assumes one origin read per cache miss.');
export default definition;
