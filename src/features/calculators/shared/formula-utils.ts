export type Cell = string | number;
export type Result = [
    Cell[][],
    Cell[][],
    string,
    string
];
export type Field = {
    k: string;
    l: string;
    v: string | number;
    min?: number;
    max?: number;
    integer?: boolean;
    options?: string[];
    visibleWhen?: { key: string; value: string };
};
export type Values = Record<string, number>; // numeric inputs; the unit selector is passed through as a string at runtime
export type CalculatorDefinition = [
    string,
    string,
    Field[],
    (v: Values) => Result
];
export const num = (n: number) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
export const short = (n: number) => {
    for (const [v, u] of [[1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e3, 'K']] as const)
        if (Math.abs(n) >= v)
            return num(n / v) + u;
    return num(n);
};
export const bytes = (n: number) => {
    const a = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB'];
    let i = 0;
    while (n >= 1000 && i < a.length - 1) {
        n /= 1000;
        i++;
    }
    return num(n) + ' ' + a[i];
};
export const dataUnits = { B: 1, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, KiB: 1024, MiB: 1024 ** 2, GiB: 1024 ** 3, TiB: 1024 ** 4 } as const;
export const sizeUnit = (k: string, l: string, v = 'KB'): Field => ({ k, l, v, options: Object.keys(dataUnits) });
export const toBytes = (n: number, unit: string) => n * dataUnits[unit as keyof typeof dataUnits];
export const visibleFields = (fields: Field[], values: Record<string, string | number>) => fields.filter(f => !f.visibleWhen || String(values[f.visibleWhen.key]) === f.visibleWhen.value);
export const dur = (s: number) => s >= 3600 ? num(s / 3600) + ' hr' : s >= 60 ? num(s / 60) + ' min' : num(s) + ' sec';
export const periods: [
    string,
    number
][] = [['Second', 1 / 86400], ['Minute', 1 / 1440], ['Hour', 1 / 24], ['Day', 1], ['Week', 7], ['Month (30d)', 30], ['Year (365d)', 365]];
export const rows = (series: [
    string,
    number
][], format = short): Cell[][] => [['Period', ...series.map(x => x[0])], ...periods.map(([p, m]) => [p, ...series.map(x => format(x[1] * m))])];
export const field = (k: string, l: string, v: number, min = 0, max?: number, integer = false): Field => ({ k, l, v, min, max, integer });
export const adv = (name: string, desc: string, fields: Field[], fn: (v: Values) => Cell[][], formula: string, note: string): CalculatorDefinition => [name, desc, fields, v => { const m = fn(v); return [m, [['Metric', 'Estimate'], ...m], formula, note]; }];
export function defaultsFor(d: CalculatorDefinition) { return Object.fromEntries(d[2].map(f => [f.k, f.v])); }
export function evaluate(d: CalculatorDefinition, input: Record<string, string | number> = {}): Result {
    const v: Record<string, string | number> = {};
    for (const f of visibleFields(d[2], { ...defaultsFor(d), ...input })) {
        const x = input[f.k] ?? f.v;
        if (f.options) {
            if (!f.options.includes(String(x)))
                throw Error('Invalid ' + f.l);
            v[f.k] = x;
            continue;
        }
        if (String(x).trim() === '' || !Number.isFinite(+x) || +x < (f.min ?? 0) || (f.max !== undefined && +x > f.max) || (f.integer && !Number.isInteger(+x)))
            throw Error('Invalid ' + f.l);
        v[f.k] = +x;
    }
    return d[3](v as Values);
}
