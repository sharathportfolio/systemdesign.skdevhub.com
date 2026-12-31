import { DataTable } from '@/components/common/PageParts';
import type {ReactNode} from "react";
import { Card } from '@/components/ui/card';
import type { Result } from './formula-utils';
export default function CalculatorResultPanel({ result,actions,hideMetrics=false }: {
    result: Result;
    actions?: ReactNode;
    hideMetrics?:boolean;
}) { return <>{!hideMetrics&&<div className="metrics">{result[0].map(([k, x]) => <Card className="metric" key={k}><div className="small">{k}</div><div className="number">{x}</div></Card>)}</div>}<div className="panel"><div className="sectiontop"><h2>Calculation breakdown</h2><div className="actions">{actions}</div></div><DataTable rows={result[1]}/></div></>; }
