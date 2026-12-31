import {Heading,Tile} from '@/components/common/PageParts';
import {type Entry} from '@/lib/content/catalog';
import {calcs} from './calculator-registry';
export default function CalculatorsPage({entry}:{entry:Entry}) {return <><Heading eyebrow="03 / CAPACITY ESTIMATION LAB" title="System design calculators" description="24 general-purpose calculators with 96 visual scenes, live charts, inputs, formulas and period breakdowns."/><div className="grid two">{calcs.map((c,i)=><Tile key={i} id={'calc-'+i} title={c[0]} description={c[1]} tag={String(i+1).padStart(2,'0')+' / 4 VISUAL SCENES'}/>)}</div><p className="note">30-day months, 365-day years and decimal units by default. Point-in-time estimates are not accumulated over time.</p></>}
