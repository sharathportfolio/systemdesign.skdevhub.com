import { field, num, short, bytes, dur, rows, adv, type CalculatorDefinition } from '../shared/formula-utils.ts';
const definition: CalculatorDefinition = adv('Concurrency', 'Estimate in-flight requests.', [field('rps', 'Arrival requests/s', 10000), field('ms', 'Average latency ms', 200)], v => [['Average in-flight requests', num(v.rps * v.ms / 1000)]], 'Little’s Law: L = λ × W', 'Requires a stable system and consistent averaging.');
export default definition;
