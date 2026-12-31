
import { describe, it, expect } from 'vitest';

import {
  calcs,
  calculate,
} from '../src/features/calculators/calculator-registry';

const expected = [
  '11.57',
  '200 MB',
  '10 GB',
  '23.15 KB/s',
  '0.86 sec',
  '3,000',
  '130 MB',
  '800K',
  '500 GB',
  '₹41,000',
  '3,521,614,606,208',
  '1 GB',
  '2.49M',
  '9,000',
  '10:1',
  '200',
  '1,000',
  '100',
  '120 ms',
  '2,000',
  '3.6 TB',
  '₹40,000',
  '3.52T',
  '3,472.22',
];

describe('24 calculator definitions', () => {
  calcs.forEach((c, i) => {
    it(c[0] + ' default', () => {
      expect(calculate(i)[0][0][1]).toBe(expected[i]);
    });

    it(c[0] + ' validation', () => {
      const f = c[2].find((x) => !x.options)!;

      expect(() => calculate(i, { [f.k]: -1 })).toThrow();

      expect(() =>
        calculate(i, { [f.k]: 'NaN' }),
      ).toThrow();
    });
  });
});
