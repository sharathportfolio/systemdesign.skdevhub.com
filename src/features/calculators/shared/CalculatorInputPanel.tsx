'use client';
import { Input } from '@/components/ui/input';
import { visibleFields, type Field } from './formula-utils';
type Values = Record<string, string | number>;
export default function CalculatorInputPanel({ fields, values, onChange }: {
    fields: Field[];
    values: Values;
    onChange: (v: Values) => void;
}) { return <div className="fields">{visibleFields(fields, values).map(f => <div key={f.k}><label htmlFor={'calc-' + f.k}>{f.l}</label>{f.options ? <select id={'calc-' + f.k} value={values[f.k]} onChange={e => onChange({ ...values, [f.k]: e.target.value })}>{f.options.map(x => <option key={x}>{x}</option>)}</select> : <Input id={'calc-' + f.k} type="number" min={f.min} max={f.max} step={f.integer ? 1 : 'any'} value={values[f.k]} onChange={e => onChange({ ...values, [f.k]: e.target.value })}/>}</div>)}</div>; }
