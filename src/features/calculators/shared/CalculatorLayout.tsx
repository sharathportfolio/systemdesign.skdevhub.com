'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import CalculatorVisualization from '../visualization/components/CalculatorVisualization';
import { Button } from '@/components/ui/button';
import { useWorkspace } from '@/stores/workspace.store';
import { evaluate, defaultsFor, visibleFields, type CalculatorDefinition } from './formula-utils';
import { csv, download } from '@/services/export';
import CalculatorInputPanel from './CalculatorInputPanel';
import CalculatorResultPanel from './CalculatorResultPanel';
export default function CalculatorLayout({ id, definition: d }: {
    id: number;
    definition: CalculatorDefinition;
}) {
    const values = useWorkspace(s => s.inputs[id]), set = useWorkspace(s => s.setInputs), shared = useWorkspace(s => s.shared);
    const v = useMemo(() => Object.fromEntries(d[2].map(f => [f.k, values?.[f.k] ?? f.v])), [d, values]);
    const [message, setMessage] = useState('');
    const result = useMemo(() => {
        try {
            return { data: evaluate(d, v), error: '' };
        }
        catch (e) {
            return { error: String(e) };
        }
    }, [d, v]);
    const data = result.data;
    const report = () => `# ${d[0]}\n\n${visibleFields(d[2], v).map(f => `${f.l}: ${v[f.k]}`).join('\n')}\n\n${data?.[0].map(x => x.join(': ')).join('\n')}\n\n${data?.[2]}\n${data?.[3]}`;
    function applyShared() {
      const mapping: Record<number, Record<string, string>> = {
        0: { mode:'throughputMode', readDaily:'readRequests', writeDaily:'writeRequests', readBatch:'batchOne', writeBatch:'batchOne', peak:'peakEffective' },
        1: { records:'writes', recordSize:'kb', recordUnit:'recordUnit', retentionDays:'days' },
        3: { outgoing:'daily', outgoingSize:'egress', outgoingUnit:'recordUnit', peak:'peakEffective' },
        5: { rps:'rps', peak:'peakEffective', per:'safe', util:'utilEffective' },
        6: { writes:'writes', kb:'decimalKB', days:'days' },
        12: { daily:'daily', growth:'growth', peak:'peakEffective' },
        14: { r:'readRequests', w:'writeRequests' },
        19: { rps:'rps' },
        23: { daily:'daily', writes:'writes', kb:'decimalKB', peak:'peakEffective', safe:'safe', price:'price' }
      };
      const updates = Object.fromEntries(Object.entries(mapping[id] ?? {}).filter(([,k])=>shared[k]!==undefined).map(([k,source])=>[k,shared[source]]));
      set(id,{...v,...updates});
      setMessage(Object.keys(updates).length ? 'Applied compatible planner assumptions. Check any remaining inputs.' : 'No applicable shared inputs.');
    }
    const inputs=<section className="vr-panel cv-inputs"><div className="sectiontop"><h2>Input assumptions</h2><Button variant="outline" size="sm" onClick={()=>set(id,defaultsFor(d))}>Reset</Button></div><p className="small">Change values to update the diagram, chart and results.</p><CalculatorInputPanel fields={d[2]} values={v} onChange={x=>set(id,x)}/></section>;
    const breakdown=<>{data&&<><CalculatorResultPanel result={data} hideMetrics actions={<><Button variant="outline" onClick={()=>navigator.clipboard.writeText(report()).then(()=>setMessage('Copied')).catch(()=>setMessage('Clipboard unavailable'))}>Copy</Button><Button variant="outline" onClick={()=>download('calculation.csv',csv(data[1]),'text/csv')}>CSV</Button><Button variant="outline" onClick={()=>download('calculation.md',report())}>MD</Button><Button variant="outline" onClick={()=>download('calculation.json',JSON.stringify({inputs:v,results:data},null,2),'application/json')}>JSON</Button></>}/><div className="panel section"><h2>Formula &amp; working</h2><div className="article"><pre>{data[2]}</pre></div><div className="small">Input substitutions: {visibleFields(d[2],v).map(f=>`${f.l} = ${v[f.k]}`).join(' · ')}</div><p className="note">{data[3]}</p><div className="small">30 days/month · 365 days/year · decimal units by default</div></div></>}<div className="actions section"><Link className="secondary" href="/capacity-planner/">Open connected planner</Link></div><div className="panel section"><h3>Shared capacity assumptions</h3><p className="small">Copy matching inputs from the planner. Confirm that workload units match before using results.</p><Button variant="outline" onClick={applyShared}>Apply planner inputs</Button><p role="status" className="small">{message}</p></div></>;
    return <CalculatorVisualization id={id} definition={d} values={v} result={data} error={result.error} inputs={inputs} breakdown={breakdown}/>;
}
