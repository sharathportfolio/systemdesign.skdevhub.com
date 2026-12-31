import { field, num, short, bytes, dur, rows, adv, type CalculatorDefinition } from '../shared/formula-utils.ts';
const definition: CalculatorDefinition = adv('Read/write ratio', 'Understand workload mix.', [field('r', 'Reads/day', 1000000), field('w', 'Writes/day', 100000)], v => [['Read/write ratio', v.w ? num(v.r / v.w) + ':1' : 'No writes'], ['Read share', v.r + v.w ? num(100 * v.r / (v.r + v.w)) + '%' : 'N/A'], ['Total RPS', num((v.r + v.w) / 86400)]], 'Ratio = reads ÷ writes; share = reads ÷ total', 'Compare logical operations separately from physical I/O.');
export default definition;
