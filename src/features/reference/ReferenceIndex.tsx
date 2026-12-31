'use client';
import { useState } from 'react';
import { Heading, Tile } from '@/components/common/PageParts';
import type { Entry } from '@/lib/content/catalog';
export default function ReferenceIndex({ entry, items, description = 'Technical notes, architecture decisions and implementation references.', summaries = {} }: {
    entry: Entry;
    items: Entry[];
    description?: string;
    summaries?: Record<string, string>;
}) { const [q, setQ] = useState(''); return <><Heading eyebrow={entry.category.toUpperCase()} title={entry.title} description={description}/><input aria-label="Filter pages" placeholder="Filter references…" value={q} onChange={e => setQ(e.target.value)}/><div className="grid two section">{items.filter(x => x.title.toLowerCase().includes(q.toLowerCase())).map(x => <Tile key={x.id} id={x.id} title={x.title} tag={x.category} description={summaries[x.id]}/>)}</div></>; }
