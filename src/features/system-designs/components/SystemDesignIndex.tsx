import Link from 'next/link';
import { Heading, Tile } from '@/components/common/PageParts';
import { pathFor, type Entry } from '@/lib/content/catalog';
import { systemDesignFor } from '../design-meta';
import './system-designs.css';

export default function SystemDesignIndex({entry}:{entry:Entry}){
  const design=systemDesignFor(entry.id);
  if(!design)return null;
  const root=entry.id===design.rootId;
  const groups=root?design.groups:design.groups.filter(g=>g.id===entry.id);
  return <>
    <Heading eyebrow="SYSTEM DESIGN" title={root?design.title:entry.title} description={design.description}/>
    <section className="panel section sd-index">
      <div className="sd-metrics">
        {[[design.chapters.length,'Chapters'],[design.chapters.length*2,'Visual scenes'],[design.pages,'Source PDF pages']].map(([n,label])=><div key={label}><small>{label}</small><strong>{n}</strong></div>)}
      </div>
      <h2>Architecture at a glance</h2><p>{design.summary}</p>
      <div className="sd-tags">{design.tags.map(t=><span key={t}>{t}</span>)}</div>
      <div className="actions">
        {!root&&<Link href={pathFor(design.rootId)} className="secondary">← Design overview</Link>}
        <Link className="primary" href={pathFor(groups[0].chapters[0].id)}>Start reading →</Link>
        <Link className="secondary" href={pathFor(design.chapters[design.chapters.length-1].id)}>Final architecture</Link>
      </div>
    </section>
    {groups.map(g=><section className="section" key={g.id}>
      <h2>{g.title}</h2><div className="grid two">{g.chapters.map(c=><Tile key={c.id} id={c.id} title={c.title} description={'2 visual scenes · '+(c.source==='Extension'?'Engineering extension':'Source pp. '+c.source)}/>)}</div>
    </section>)}
  </>;
}
