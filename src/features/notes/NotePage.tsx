'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Heading } from '@/components/common/PageParts';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { useWorkspace } from '@/stores/workspace.store';
import { catalog, type Entry } from '@/lib/content/catalog';
import { download } from '@/services/export';
import MermaidDiagram from '@/components/diagrams/MermaidDiagram';
type Note = {
    title: string;
    html: string;
    text: string;
};
export default function NotePage({ entry, note }: {
    entry: Entry;
    note: Note;
}) {
    const ref = useRef<HTMLElement>(null);
    const [headings, setHeadings] = useState<{
        id: string;
        text: string;
    }[]>([]), [progress, setProgress] = useState(0), [active, setActive] = useState(''), [fullscreen, setFullscreen] = useState(false), [code, setCode] = useState(''), [split, setSplit] = useState(false);
    const font = useWorkspace(s => s.font), setFont = useWorkspace(s => s.setFont), focus = useWorkspace(s=>s.focus), setFocus=useWorkspace(s=>s.setFocus);
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const hs = [...el.querySelectorAll<HTMLElement>('h2,h3,h4')];
        hs.forEach((h,i)=>{ h.id ||= 'heading-'+i; if(!h.querySelector('.heading-link')) {const a=document.createElement('a');a.className='heading-link';a.href='#'+h.id;a.textContent=' #';a.setAttribute('aria-label','Link to '+h.textContent);h.append(a);} });
        el.querySelectorAll('table').forEach(t=>{if(t.parentElement?.className!=='tablewrap'){const w=document.createElement('div');w.className='tablewrap';t.before(w);w.append(t)}});
        el.querySelectorAll('pre').forEach(pre=>{if(!pre.querySelector('.codecopy')){const b=document.createElement('button');b.className='codecopy';b.textContent='Expand';b.type='button';b.onclick=()=>setCode(pre.querySelector('code')?.textContent??pre.textContent??'');pre.prepend(b)}});
        setHeadings(hs.map(h => ({ id: h.id, text: (h.textContent || '').replace(/ #$/, '') })));
        const scroll = () => { const max = document.documentElement.scrollHeight - innerHeight; setProgress(max > 0 ? Math.min(100, scrollY / max * 100) : 100); setActive(hs.filter(h => h.getBoundingClientRect().top < 140).at(-1)?.id || hs[0]?.id || ''); };
        scroll();
        window.addEventListener('scroll', scroll, { passive: true });
        if (location.hash)
            requestAnimationFrame(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView());
        return () => window.removeEventListener('scroll', scroll);
    }, [note]);
    const siblings = catalog.filter(x => x.parent === entry.parent && x.file), i = siblings.findIndex(x => x.id === entry.id);
    const diagram = note.text.match(/```mermaid\s*\n([\s\S]*?)```/)?.[1];
    const firstCode = note.text.match(/```[^\n]*\n([\s\S]*?)```/)?.[1];
    return <><div className="modular-progress" style={{ width: progress + '%' }}/><div className="actions" style={{marginBottom:18}}><Link className="secondary" href={catalog.find(x=>x.id===entry.parent)?.path??'/'}>← Back</Link></div><Heading eyebrow={entry.id.startsWith('ig-')?'INSTAGRAM NEWSFEED / '+String(Number(entry.id.slice(3))+1).padStart(2,'0'):entry.category.toUpperCase()} title={note.title}/><div className="actions" style={{margin:'12px 0'}}><Button variant="outline" onClick={()=>setFont(font-1)}>A−</Button><Button variant="outline" onClick={()=>setFont(font+1)}>A+</Button><Button variant="outline" onClick={()=>navigator.clipboard.writeText(note.text)}>Copy notes</Button><Button variant="outline" onClick={()=>download(entry.id+'.md',note.text)}>Download notes</Button></div><div className="actions readtools"><Button variant="outline" onClick={()=>setFocus(!focus)}>{focus?'Exit focus':'Focus reading'}</Button><Button variant="outline" onClick={()=>setFullscreen(true)}>Fullscreen notes</Button><Button variant="outline" onClick={()=>setSplit(!split)}>Split diagram</Button><Button variant="outline" onClick={()=>window.print()}>Print notes</Button></div><details className="mobile-toc"><summary>On this page</summary>{headings.map(h => <a key={h.id} href={'#' + h.id}>{h.text}</a>)}</details><div className={'articlelayout ' + (split ? 'modular-split' : '')}><article ref={ref} className="article" id="article" onDoubleClick={e => {
            const pre = (e.target as HTMLElement).closest('pre');
            if (pre)
                setCode(pre.innerText);
        }} dangerouslySetInnerHTML={{ __html: note.html }}/><div className="toc"><div className="navlabel" style={{margin:"0 0 8px"}}>ON THIS PAGE</div>{headings.map(h => <a key={h.id} href={'#' + h.id} aria-current={active === h.id ? 'location' : undefined}>{h.text}</a>)}{firstCode && <button className="secondary" onClick={() => setCode(firstCode)}>Fullscreen code</button>}</div>{split && <div className="panel"><h2>Diagram / code reference</h2>{diagram ? <MermaidDiagram source={diagram}/> : <pre>{firstCode || 'No diagram in this note.'}</pre>}</div>}</div><div className="prevnext">{i > 0 && <Link href={siblings[i - 1].path}>← {siblings[i - 1].title}</Link>}{i < siblings.length - 1 && i >= 0 && <Link href={siblings[i + 1].path}>{siblings[i + 1].title} →</Link>}</div><Dialog open={fullscreen} onOpenChange={setFullscreen}><DialogContent><DialogTitle>{note.title}</DialogTitle><article className="article" dangerouslySetInnerHTML={{ __html: note.html }}/></DialogContent></Dialog><Dialog open={!!code} onOpenChange={v => !v && setCode('')}><DialogContent><DialogTitle>Code reference</DialogTitle><Button onClick={() => navigator.clipboard.writeText(code)}>Copy code</Button><pre>{code}</pre></DialogContent></Dialog></>;
}
