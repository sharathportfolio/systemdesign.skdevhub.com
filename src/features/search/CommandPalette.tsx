'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Fuse from 'fuse.js';
import { catalog } from '@/lib/content/catalog';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
export default function CommandPalette() {
    const [open, setOpen] = useState(false), [q, setQ] = useState(''), [filter, setFilter] = useState('All');
    const fuse = useMemo(() => new Fuse(catalog, { keys: [{ name: 'title', weight: 3 }, { name: 'text', weight: 1 }], threshold: .35, ignoreLocation: true }), []);
    const results = (q.trim() ? fuse.search(q, { limit: 100 }).map(x => x.item) : catalog).filter(x => filter === 'All' || x.category === filter).slice(0, 30);
    useEffect(() => {
        function key(e: KeyboardEvent) {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' || e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
                e.preventDefault();
                setOpen(true);
            }
        }
        const show = () => setOpen(true);
        window.addEventListener('keydown', key);
        window.addEventListener('systemcraft-search', show);
        return () => { window.removeEventListener('keydown', key); window.removeEventListener('systemcraft-search', show); };
    }, []);
    return <><div className="search"><input aria-label="Search notes" placeholder="Search notes…  /" value={open?q:""} onClick={()=>setOpen(true)} onChange={e=>{setQ(e.target.value);setOpen(true)}}/></div><button className="secondary command-trigger" aria-label="Open command palette" onClick={() => setOpen(true)}>⌘ K</button><Dialog open={open} onOpenChange={setOpen}><DialogContent><DialogTitle>Search technical reference</DialogTitle><DialogDescription>Search titles and full note content.</DialogDescription><input autoFocus aria-label="Search notes" value={q} onChange={e => setQ(e.target.value)} placeholder="Search concepts, calculators, designs…"/><select aria-label="Filter category" value={filter} onChange={e => setFilter(e.target.value)}>{['All', ...new Set(catalog.map(x => x.category))].map(c => <option key={c}>{c}</option>)}</select><div className="search-list">{results.map(x => <Link key={x.id} className="sb-link" href={x.path} onClick={() => setOpen(false)}>{x.title}<span className="small">{x.category}</span></Link>)}{!results.length && <p>No matches.</p>}</div></DialogContent></Dialog></>;
}
