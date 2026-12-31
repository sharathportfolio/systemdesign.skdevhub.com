import Link from 'next/link';
import { pathFor } from '@/lib/content/catalog';
export function Heading({ eyebrow, title, description }: {
    eyebrow: string;
    title: string;
    description?: string;
}) { return <><div className="eyebrow">{eyebrow}</div><h1>{title}<span className="accent">.</span></h1>{description && <p>{description}</p>}</>; }
export function Tile({ id, title, description, tag }: {
    id: string;
    title: string;
    description?: string;
    tag?: string;
}) { return <Link className="tile modular-tile" href={pathFor(id)}>{tag && <span className="badge">{tag}</span>}<h3>{title} <span className="accent">↗</span></h3>{description && <p>{description}</p>}</Link>; }
export function DataTable({ rows }: {
    rows: (string | number)[][];
}) { return <div className="tablewrap"><table><thead><tr>{rows[0]?.map((x, i) => <th key={i}>{x}</th>)}</tr></thead><tbody>{rows.slice(1).map((r, i) => <tr key={i}>{r.map((x, j) => <td key={j}>{x}</td>)}</tr>)}</tbody></table></div>; }
